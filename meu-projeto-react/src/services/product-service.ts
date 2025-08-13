import type { ProductDTO } from "../models/product";

export function findAll() : ProductDTO[] {
    return products;
}

export function findById(id:number) {
    return products.find(x => x.id === id);
}

const products : ProductDTO[] = [
    {
        id: 1,
        imgUrl: "https://a-static.mlcdn.com.br/1500x1500/smartphone-xiaomi-redmi-note-14-pro-256gb-8gb-ram-tela-de-6-67-camera-200-8-2mp-32mp/celcomerce/65c4c462e29e11efb3564201ac18503c/80b9e2286556b9bf44dd18a021c86a57.jpeg",
        descricao: "MEMÓRIA INTERNA 256GB / MEMÓRIA RAM 8GB + 4GB de Memória Virtual (Opcional) / TAXA DE ATUALIZAÇÃO 120Hz / CÂMERA Principal Triple: Wide de 200MP f/1.65, Ultra Wide de 8MP f/2.2 e Macro de 2MP f/2.4 + Câmera Frontal de 32MP f/2.2 / PROCESSADOR CPU MediaTek Helio G100 Ultra (6 nm) Octa Core (Dual Core de 2.2GHz + Hexa Core de 2.0GHz) / GPU ARM Mali-G57 MC2 / SISTEMA OPERACIONAL Android 14 + HyperOS 1.0 / TELA 6.67 Full HD+, AMOLED com proteção Corning Gorilla Glass Victus 2 / FREQUÊNCIA 2G FREQUÊNCIA 3G FREQUÊNCIA 4G / SIM CARDDual SIM (Nano) - (O segundo cartão SIM e o cartão de memória Micro SD não podem ser usados simultaneamente) / BATERIA 5.500 mAh / CARREGADOR Até 45 watts / COMUNICAÇÃO USB-C - Conector Mini Jack 3.5 mm / MEMÓRIA EXTERNA Suporta cartão Micro SD de até 1TB / CONECTIVIDADE WIRELESS Wi-Fi 802.11 a/b/g/n/ac, banda dupla 2.4GHz e 5GHz - Bluetooth 5.3 - NFC / VÍDEO Qualidade máxima de captura: Full HD a 60 fps / LOCALIZAÇÃO GPS - GLONASS - BeiDou - Galileo - QZSS/ SENSOR Impressão Digital - Proximidade - Acelerômetro - Giroscópio - Sensor de Luz Ambiente - Bússola Eletrônica - IR Blaster - Motor Linear Z-Axis / ÁUDIO Hi-Res - Dolby Atmos / INCLUI Adaptador de energia - Cabo USB - Capinha - Manual",
        nome: "Redmi Note 14 pro 5g",
        marca: "Xiaomi",
        preco: 1699.99,
    },
    {
        id: 2,
        imgUrl: "https://images.tcdn.com.br/img/img_prod/625110/xiaomi_15_pro_256gb_12gb_ram_cn_version_snapdragon_white_6833_1_85caddbf3e2a1cfc4094f4dca9605972.jpg",
        descricao: "Display: 6,36 polegadas, 97,6 cm 2 (~90,0% de proporção tela-corpo), Sistema Operacional: Android 15, HyperOS 2, Resolução: 1200 x 2670px, Capacidade: 256GB 12GB RAM, 512GB 12GB RAM, 512GB 16GB RAM, 1TB 16GB RAM, Cartão de Memória: Não, Tecnologia de Rede: GSM / HSPA / LTE / 5G / Wi-Fi",
        nome: "Xiaomi 15",
        marca: "Xiaomi",
        preco: 3699.99,
    },
    {
        id: 3,
        imgUrl: "https://reidocelular.com.br/wp-content/uploads/2025/01/as-2025-01-13T091752.317.png.webp",
        descricao: "Processamento e tela para competir e vencer. Novo processador Mediatek Dimensity 7300-Ultra e tela curva AMOLED de 1.5 de 120Hz, seu novo setup game móvel de alta performance.",
        nome: "Poco x7",
        marca: "Xiaomi",
        preco: 1599.99,
    },
    {
        id: 4,
        imgUrl: "https://malibushop.com.br/wp-content/uploads/2024/02/8c92007e7788fda65f01c58cab3bddcdd9854843.jpg",
        descricao: "O X.7 Pro é um smartphone Android de bom nível, ótimo para fotos, que pode satisfazer até o mais exigente dos usuários. Tem uma enorme tela Touchscreen de 6.67 polegadas com uma resolução de 2712x1220 pixel, mas lamentavelmente exibe apenas 0mil cores. Sobre as características deste Poco X7 Pro na verdade não falta nada. Começando pelo 5G que permite a transferência de dados e excelente navegação na internet, além de conectividade Wi-fi e GPS. Tem também leitor multimídia, videoconferência e bluetooth. Enfatizamos a boa memória interna de 512 GB mas sem a possibilidade de expansão. O Poco X7 Pro é um produto com poucos concorrentes em termos de multimídia graças à câmera de 50 megapixels que permite ao Poco X7 Pro tirar fotos fantásticas com uma resolução de 8165x6124 pixels e gravar vídeos em 4K a espantosa resolução de 3840x2160 pixels. Muito fino, 8.3 milímetros, o que torna o Poco X7 Pro realmente interessante.",
        nome: "Poco x7 Pro",
        marca: "Xiaomi",
        preco: 2599.99,
    },
    {
        id: 5,
        imgUrl: "https://a-static.mlcdn.com.br/800x560/celular-xiaomi-redmi-note-13-5g-512gb-12gb-ram-6-67-108-8-2mp-16mp/infinitecellstore/1131e7ca23a611efaf6e4201ac185034/9fd847381c8281b4fed70033a9d26613.jpeg",
        descricao: "Xiaomi Redmi Note 13 5G - 8 + 256 GB, tela AMOLED FHD + 120 Hz de 6,67, MediaTek Dimensity 6080, câmera tripla de até 108 MP, carregamento rápido de 33 W", 
        nome: "redmi Note 13 5g",
        marca: "Xiaomi",
        preco: 1399.99,
    },
    {
        id: 6,
        imgUrl: "https://i02.appmifile.com/855_operatorx_operatorx_opx/11/01/2024/4fad3c8039e37a4fa97f8be0462e88e5.png?thumb=1&q=85",
        descricao: "Redmi Note 13 Pro, 5g, 256gb, 8GB Ram ,fotos incríveis com 200mp de resolução capture fotos e vídeos incrivelmente nítidos e detalhados com a poderosa câmera de 200mp com estabilização ótica. Ideal para quem busca qualidade superior. - tela espetacular amoled de 6,67, com resolução 1,5k e taxa de atualização de 120hz desfrute de imagens impressionantemente fluidas e uma experiência visual de tirar o fôlego na tela com qualidade superior em cores e contraste. Perfeita para entretenimento. - processador snapdragon® 7s gen 2 desempenho veloz e processamento para todas as tarefas, desde apps até jogos mais exigentes. - carregador turbo e bateria de longa duração com o carregador de 67w incluso na caixa a recarga é completa em poucos minutos. E com a potente bateria de 5100mah, você fica longe das tomadas por muito mais tempo.",
        nome: "redmi Note 13 Pro 5g",
        marca: "Xiaomi",
        preco: 1999.99,
    },
    {
        id: 7,
        imgUrl: "https://images.tcdn.com.br/img/img_prod/625110/xiaomi_15_pro_1tb_16gb_ram_cn_version_snapdragon_white_6829_1_209e6385f5bd0282f99da17ab1e4d751.jpg",
        descricao: "O Xiaomi 15 Pro é um smartphone Android avançado e abrangente em todos os pontos de vista com algumas características excelentes. Tem uma grande tela de 6.73 polegadas e uma resolução de 3200x1440 pixels que é uma das mais altas atualmente em circulação. As funcionalidades oferecidas pelo Xiaomi 15 Pro são muitas e inovadoras. Começando pelo 5G que permite a transferência de dados e excelente navegação na internet. Enfatizamos a excelente memória interna de 1024 GB mas sem a possibilidade de expansão.", 
        nome: "Xiaomi 15 Pro",
        marca: "Xiaomi",
        preco: 4399.99,
    },

]

