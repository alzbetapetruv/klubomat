# Klubomat 2 – návod

Klubomat má tři části:

| Soubor | K čemu je |
|---|---|
| `index.html` | hra pro děti (otevírá se z odkazu nebo QR kódu) |
| `studio.html` | Klubomat Studio pro výzkumníky: úprava misí, zveřejnění, stažení Excelu |
| `apps-script/Code.gs` | malý server v Google Apps Scriptu, ukládá **jen zašifrované** odpovědi |

Ostatní soubory (`shared.js`, `vychozi-pruzkum.js`, `nastaveni.js`) jsou pomocné.

---

## A. Jednorázové zprovoznění (cca 20 minut, jednou pro celý tým)

### 1. Tabulka a server v Google
1. V Google Disku založ novou prázdnou tabulku, např. **Klubomat – data**.
2. V tabulce otevři **Rozšíření → Apps Script**.
3. Smaž, co je v editoru, a vlož celý obsah souboru `apps-script/Code.gs`.
4. Na řádku `const HESLO_SPRAVCE = 'ZMENTE-TOTO-HESLO';` napiš vlastní dlouhé heslo (aspoň 14 znaků). To je **heslo správce**, které se zadává ve Studiu.
5. Ulož (ikona diskety).
6. **Nasadit → Nové nasazení → typ: Webová aplikace**.
   - Spustit jako: **Já**
   - Kdo má přístup: **Kdokoli**
7. Potvrď oprávnění a zkopíruj **adresu webové aplikace** (končí na `/exec`).

### 2. Propojení
Otevři `nastaveni.js` (stačí Poznámkový blok) a adresu vlož mezi uvozovky:

```js
window.KLUBOMAT_NASTAVENI = {
  apiUrl: 'https://script.google.com/macros/s/.../exec'
};
```

### 3. Zveřejnění hry na internetu (GitHub Pages, zdarma)
1. Na github.com si založ účet a nový repozitář, např. `klubomat`.
2. **Add file → Upload files** a přetáhni sem všechny soubory z této složky (včetně složky `apps-script`, i když na webu potřeba není).
3. **Settings → Pages → Branch: main → Save**. Za chvíli se objeví adresa, např. `https://tvuj-ucet.github.io/klubomat/`.
4. Studio je pak na `…/klubomat/studio.html`.

Hotovo. Na GitHubu jsou jen soubory hry, **žádná data**. Nic dalšího se už nenasazuje. Otázky se mění ve Studiu.

---

## B. Běžná práce (výzkumnice)

1. Otevři **Studio** a přihlas se heslem správce.
2. **+ Nový průzkum** → název (např. *Louny 2026*) → **heslo k datům**.
   - Heslem k datům se odemykají odpovědi. Ulož si ho do správce hesel. **Když se ztratí, data už nepůjde otevřít.**
   - Zároveň se stáhne záloha klíče. Bez hesla je k ničemu, ale ulož si ji.
3. Uprav mise. Vpravo vidíš hru na mobilu a můžeš v ní klikat.
   - Možnosti se píšou po řádcích: `🎧 Hudba`. Skupinu začneš řádkem `# Sport a pohyb`.
   - U místních míst doplň názvy z obce (např. `🏠 V Hostíku`).
4. **Zveřejnit průzkum** → zkopíruj odkaz. Z odkazu si vytvoř QR kód a pošli ho partnerům.
5. Data: **Stáhnout Excel** → heslo k datům. Rozšifruje se až u tebe v počítači. List `otazky` obsahuje popis sloupců.
6. Po skončení sběru klikni na **Pozastavit sběr**.

### Další obec
Každá obec je samostatný průzkum s vlastním odkazem, daty a heslem k datům. Průzkumy můžou běžet souběžně.
- **Duplikovat** (v seznamu průzkumů nebo nahoře v editoru) založí nový průzkum se stejnými misemi, úvodem i koncem. Data se nepřenáší a vytvoří se nové šifrovací klíče a nové heslo k datům.
- Po duplikování uprav místní názvy (místa, organizace) a zveřejni.

---

## C. Ochrana dat – co je ošetřeno a co zbývá

**Ošetřeno technicky**
- Odpovědi se šifrují už v telefonu dítěte (RSA-OAEP 3072 + AES-GCM). Google vidí jen nečitelný text.
- Hra ani skript neukládají údaje o zařízení, IP adresy, přesný čas (jen den), rok narození ani jméno. (Google a GitHub si mohou vést vlastní technické záznamy o přístupech.)
- Žádná AI služba ani Vercel. Hra nenačítá ani písma z Googlu.
- Na sdíleném tabletu nezůstanou čitelné odpovědi. Když se odeslání nepovede, uloží se jen zašifrovaná kopie, která se odešle příště.
- Dítě může hru kdykoli ukončit (✕, nic se neuloží) a mise přeskočit.
- Před začátkem dostane dítě informace přiměřené věku (upravuje se ve Studiu).
- Studio při stažení upozorní na malé skupiny (méně než 5 dětí v kombinaci věk × pohlaví).

**Zbývá vyřešit organizačně (s pověřencem pro ochranu osobních údajů MMR)**
- Právní základ zpracování (pravděpodobně úkol ve veřejném zájmu / výzkum) a záznam o činnosti zpracování.
- Zda je potřeba posouzení vlivu (DPIA). Jde o děti a zranitelnou skupinu.
- Informace pro rodiče (leták, který rozdávají partneři) s kontaktem.
- Kde se ukládají stažené Excely, kdo k nim má přístup a kdy se mažou.
- Google účet, pod kterým běží tabulka (ideálně pracovní, ne soukromý).

Tento návod není právní posouzení.
