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
    titulo: "Redmi Watch 5 Active vale a pena? Review",
    data: "dezembro de 2026",
    video: "https://youtube.com/shorts/vLrWN-TOh2I",
    produtos: [
      {
        nome: "Smartwatch Xiaomi Redmi Watch 5 Active (tela 2\", ligação no pulso)",
        foto: "img/redmi-watch-5-active.webp",
        selo: "VEREDITO: COMPRA",
        lojas: [
          { nome: "Ver no Mercado Livre", link: "https://meli.la/25GpF1W" }
        ]
      }
    ]
  },
  {
    titulo: "Projetor HY300 vale a pena? Review",
    data: "dezembro de 2026",
    video: "https://youtube.com/shorts/s8tPZPLfVLY",
    produtos: [
      {
        nome: "Projetor portátil HY300 (Android, Wi-Fi, Bluetooth, gira 180°)",
        foto: "img/projetor-hy300.webp",
        selo: "VEREDITO: COMPRA",
        lojas: [
          { nome: "Ver no Mercado Livre", link: "https://meli.la/1CwR2SF" }
        ]
      }
    ]
  },
  {
    titulo: "Galaxy A17 vale a pena? Review",
    data: "dezembro de 2026",
    video: "https://youtube.com/shorts/uAvvlgpULIk",
    produtos: [
      {
        nome: "Samsung Galaxy A17 5G (128GB ou 256GB)",
        foto: "img/galaxy-a17.webp",
        selo: "VEREDITO: COMPRA",
        lojas: [
          { nome: "128GB · 4GB RAM no Mercado Livre", link: "https://meli.la/2sys2jk" },
          { nome: "256GB · 8GB RAM no Mercado Livre", link: "https://meli.la/23px1fe" }
        ]
      }
    ]
  },
  {
    titulo: "Headphone Dapon H02D vale a pena? Review",
    data: "dezembro de 2026",
    video: "https://youtube.com/shorts/QFcd2FFl2H4",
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
    video: "https://youtube.com/shorts/b6nVO-sVog0",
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
    video: "https://youtube.com/shorts/LHLM1kxxhOM", // link do vídeo no YouTube/TikTok (opcional)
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
