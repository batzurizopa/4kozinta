# 4koZinta mahaigainerako (Windows)

4koZinta weba bera, ordenagailuan programa gisa, internetik gabe. Ordenagailuko bertsioan ideia bakoitzak **4, 6 edo 8 pista** izan ditzake («+ Ideia berria» sakatzean aukeratzen da, eta Ezarpenak-en handitu daiteke).

## Erabili

- `4koZinta-<bertsioa>-portable.exe`: deskargatu eta ireki. Ez da instalatu behar.
- Windows-ek «Windows-ek zure ordenagailua babestu du» esan dezake (programa ez dago sinatuta): **Informazio gehiago › Exekutatu hala ere**.
- Mikrofonoa: Windows › Ezarpenak › Pribatutasuna › Mikrofonoa › «Utzi mahaigaineko aplikazioei mikrofonoa erabiltzen».
- Datuak `%APPDATA%\4koZinta`-n gordetzen dira (webeko 4koZinta-tik bereizita). Ideiak batetik bestera eramateko: Esportatu › Saioa (.zip) eta Inportatu.

## Eraiki (garatzaileentzat)

```
cd desktop
npm install
npm start          # probatu
npm run dist:win   # dist/4koZinta-<bertsioa>-portable.exe
```

`copy-web.js`-k gurasoko karpetako weba `web/`-ra kopiatzen du; `afterpack.js`-k exe-ari ikonoa eta izena jartzen dizkio (wine gabe).

Lizentzia: PolyForm Noncommercial 1.0.0. Bateria: Virtuosity Drums (CC0) eta Groove MIDI Dataset (CC BY 4.0, Google LLC).
