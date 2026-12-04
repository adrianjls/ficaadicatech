/*
============================================================
COMO ADICIONAR UM VÍDEO NOVO
Copie um bloco { ... } inteiro e cole NO TOPO da lista VIDEOS.
O primeiro da lista aparece como "Último vídeo".
- link vazio ("") vira o botão "link em breve".
- só links que começam com https:// viram botão (segurança).
- foto: caminho de uma imagem da pasta img/ (ex.: "img/produto.webp").
- selo é opcional (texto pequeno amarelo em cima da foto).
============================================================
*/
const VIDEOS = [
  {
    titulo: "Headphone Dapon H02D vale a pena? Review",
    data: "dezembro de 2026",
    video: "",
    produtos: [
      {
        nome: "Headphone Dapon H02D (Bluetooth + cabo P2)",
        foto: "img/dapon-h02d.webp",
        selo: "VEREDITO: COMPRA",
        lojas: [
          { nome: "Ver no Mercado Livre", link: "https://meli.la/2hNpSvz" }
        ]
      }
    ]
  },
  {
    titulo: "Starlink Mini X vale a pena? Review",
    data: "dezembro de 2026",
    video: "",
    produtos: [
      {
        nome: "Starlink Mini X (antena + roteador Wi-Fi 6)",
        foto: "img/starlink-mini-x.webp",
        selo: "VEREDITO: COMPRA (pra quem precisa)",
        lojas: [
          { nome: "Ver no Mercado Livre", link: "https://meli.la/32wBNv3" }
        ]
      }
    ]
  },
  {
    titulo: "Galaxy Buds Core vale a pena? Review",
    data: "dezembro de 2026",
    video: "", // link do vídeo no YouTube/TikTok (opcional)
    produtos: [
      {
        nome: "Samsung Galaxy Buds Core",
        foto: "img/galaxy-buds-core.webp",
        selo: "VEREDITO: COMPRA",
        lojas: [
          { nome: "Ver no Mercado Livre", link: "https://meli.la/2k5WY4p" }
        ]
      }
    ]
  }
];
