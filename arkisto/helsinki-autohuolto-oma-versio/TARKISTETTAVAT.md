# Helsinki Autohuolto: varmista nämä ennen julkaisua

Sivu on tehty julkisista tiedoista (vanha sivu helsinkiautohuolto.fi, Google-yritysprofiili ja
PRH:n avoin data, haettu 17.12.2026). Alla ovat kohdat, jotka yrittäjän pitää vahvistaa.

## Pakko varmistaa
1. **Aukioloajat.** Lähteet ovat ristiriidassa:
   - Google: ma–to 8–14, pe 8–12, la–su suljettu (sivulla käytetään näitä)
   - vanha sivu, sivu 1: ma–to 9–14, pe 9–12, la–su sopimuksen mukaan
   - vanha sivu, sivu 2: ma–pe 9–17
2. **Hinnat** ovat vanhalta sivulta vuodelta 2022: öljynvaihto alk. 40 €, renkaiden vaihto 40 €,
   vikakoodien luku 40 €, jäähdytysneste 100 €, jarruneste 100 €, jakohihna alk. 250 €.
   Ovatko ne yhä voimassa, ja sisältävätkö ne ALV:n?
3. **Luvut vanhalta sivulta:** yli 300 autoa vuodessa, mekaanikoilla yli 20 vuoden kokemus,
   12 kk takuu työlle ja osille, kolme nosturia, joista yksi pidetään vapaana. Pitävätkö yhä?
4. **Lupaus "Päätät itse, tehdäänkö lisätyö"** (WhatsApp-video ja hinta-arvio ennen lisätöitä).
   Se perustuu asiakasarvioihin. Pitääkö se aina paikkansa?
5. **Asiakaslainaukset:** Yksi on vanhalta sivulta, neljä
   ovat julkisia Google-arvioita (lainattu lyhennettyinä, etunimi ja sukunimen alkukirjain).
   Sopiiko yrittäjälle, että niitä lainataan sivulla?
6. **Google-arvosana 4,7 (92 arviota)** on tarkistettu 17.12.2026. Päivitä luku tarvittaessa.

## Puuttuu (sivu toimii ilman, mutta paranee)
- **Logo:** yrityksellä ei ole logoa. Sivulla on uusi sanamerkki, jonka tunnus on kolme
  nosturia (kolmas punainen). Hyväksyykö yrittäjä sen?
- **Ihmiset:** sivulla ei ole vielä mekaanikkojen nimiä eikä kuvia. Ne nostaisivat
  luottamusta eniten. Kysy nimet, roolit ja lupa kuviin.
- **Kuvat:** sivulla on yrityksen itse Googleen lisäämä kuva sisäänajosta (syyskuu 2021).
  Onko sisäänajo yhä samannäköinen? Vanhan sivun kuvia ei käytetty: ne ovat Wixin
  kuvapankkikuvia, joita saa käyttää vain Wix-sivuilla, eivätkä ne näytä tätä korjaamoa.
  Kartta on OpenStreetMapista (lähde mainittu kuvassa).
  Sivu paranee eniten näillä kuvilla (puhelimella, vaakasuunnassa, päivänvalossa):
  1. korjaamo ulkoa kyltin kanssa
  2. kolme nosturia hallissa, mieluiten kolmas tyhjänä
  3. mekaanikko työssä, kädet ja työkalu lähellä
  4. kuvakaappaus WhatsApp-videosta asiakkaalle (ilman henkilötietoja)
  5. tiimikuva nimien kanssa
- **Toimialue:** schemaan on merkitty Konala, Pitäjänmäki, Kannelmäki, Malminkartano ja
  Etelä-Haaga. Tarkista, ovatko nämä oikeat.

## Tekninen
- Testattu 17.12.2026: Lighthouse (mobiili) nopeus, saavutettavuus, parhaat käytännöt ja
  hakukoneoptimointi 100/100/100/100. axe-saavutettavuustesti 0 virhettä (tietokone ja mobiili).
- Julkaisussa kannattaa ottaa käyttöön palvelimen pakkaus (gzip/brotli) ja pitkä välimuisti
  fonteille ja kuville.
- Sivu on staattinen, joten julkaisuun riittää mikä tahansa webhotelli tai Netlify. Kaikki
  tiedostot ovat kansiossa `helsinki-autohuolto/`.
- Tarjouslomake avaa valmiin viestin WhatsAppiin (040 661 7027) tai sähköpostiin, joten
  palvelinta ei tarvita.
- Ei evästeitä eikä seurantaa. Fontit, kuvat ja kartta ovat sivun omia tiedostoja, joten
  sivu ei lataa mitään ulkopuolisilta palveluilta.
- Verkkotunnus helsinkiautohuolto.fi on nyt Wixissä. Siirto pitää sopia yrittäjän kanssa.
