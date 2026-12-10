import React from 'react';
import TrailPage from '../components/TrailPage';

const lugares = [
  {
    id: 'jardim-botanico-festas',
    nome: 'Jardim Botânico de São Paulo',
    bairro: 'Água Funda',
    categoria: 'Natureza e jardins',
    preco: 'A partir de R$ 39,90 · ingresso pago',
    descricao: 'Passeio em meio à natureza, com jardins, trilhas e espaços para contemplação. Crianças de até 3 anos e pessoas com deficiência que atendam às regras do local, entre outros casos específicos, têm gratuidade.',
    coords: [-23.6514, -46.6303],
    endereco: 'Av. Miguel Estefno, 3031, Água Funda, São Paulo',
    infoUrl: 'https://www.jardimbotanico.com.br/ingressos/',
    infoLabel: 'Ingressos e informações',
  },
  {
    id: 'paulista-festas',
    nome: 'Avenida Paulista',
    bairro: 'Região central',
    categoria: 'Decoração de Natal',
    preco: 'Gratuito',
    descricao: 'Passeio para apreciar as luzes, árvores e decorações natalinas, uma opção para amigos e família. A programação de Natal 2026 está prevista de 26/11/2026 a 05/01/2027, sujeita a alterações.',
    coords: [-23.5614, -46.6559],
    endereco: 'Avenida Paulista, Bela Vista, São Paulo',
    infoUrl: 'https://festas.prefeitura.sp.gov.br/',
    infoLabel: 'Programação de Natal',
  },
  {
    id: 'mundo-animal-festas',
    nome: 'Mundo Animal – Ipiranga',
    bairro: 'Vila das Mercês',
    categoria: 'Restaurante temático',
    preco: 'Entrada gratuita · consumo pago',
    descricao: 'Restaurante temático com decoração inspirada na selva e atrações para crianças. Possui espaço infantil com monitoria gratuita; não há cobrança de entrada.',
    coords: [-23.6251, -46.6082],
    endereco: 'Rua Dom Vilares, 493, Vila das Mercês, São Paulo',
    infoUrl: 'https://www.euamomundoanimal.com.br/ipiranga',
    infoLabel: 'Site oficial',
  },
  {
    id: 'cantareira-festas',
    nome: 'Parque Estadual da Cantareira – Núcleo Pedra Grande',
    bairro: 'Horto Florestal',
    categoria: 'Trilhas e mirante',
    preco: 'R$ 60 inteira · R$ 30 meia-entrada',
    descricao: 'Trilhas em meio à Mata Atlântica e contemplação da cidade pelo mirante. Funciona de quarta a domingo, das 8h às 17h. Consulte as regras de acesso antes da visita.',
    coords: [-23.4502, -46.6336],
    endereco: 'Rua do Horto, região do Horto Florestal, São Paulo',
    infoUrl: 'https://florestacantareira.urbiapass.com.br/',
    infoLabel: 'Ingressos e informações',
  },
  {
    id: 'jaragua-festas',
    nome: 'Parque Estadual do Jaraguá',
    bairro: 'Vila Chica Luiza',
    categoria: 'Trilhas e mirantes',
    preco: 'Gratuito',
    descricao: 'Opção para caminhadas, trilhas e mirantes, com vista panorâmica da cidade a partir do Pico do Jaraguá. Conforme o guia estadual, funciona de terça a domingo, das 7h às 17h.',
    coords: [-23.4563, -46.7665],
    endereco: 'Rua Antônio Cardoso Nogueira, 539, Vila Chica Luiza, São Paulo',
    infoUrl: 'https://guiadeareasprotegidas.sp.gov.br/ap/parque-estadual-jaragua/',
    infoLabel: 'Guia de áreas protegidas',
  },
  {
    id: 'camping-olho-dagua-festas',
    nome: "Camping Seguro – Pico do Olho D'Água",
    bairro: 'Mairiporã',
    categoria: 'Camping e natureza',
    preco: 'A partir de R$ 50 por pessoa',
    descricao: 'Para acampar, observar o céu e apreciar o pôr e o nascer do sol; uma alternativa para o Réveillon em contato com a natureza. Consulte disponibilidade e condições para a data escolhida. Reserve com antecedência e confirme o valor de Réveillon e o endereço atualizado diretamente com o estabelecimento.',
    coords: [-23.3211, -46.5871],
    endereco: "Pico do Olho D'Água, Mairiporã, SP",
    infoUrl: 'https://campingmairipora.com.br/',
    infoLabel: 'Reservas e informações',
  },
];

export default function Festas() {
  return (
    <TrailPage
      eyebrow="Festas de fim de ano · São Paulo"
      title="Celebre o fim"
      highlight="de ano."
      description="Sugestões de passeios em São Paulo e região para aproveitar o fim de ano, com opções gratuitas, atrações temáticas e contato com a natureza. Os valores podem mudar; confira horários especiais, reservas e agendamentos antes de sair."
      accent="bg-mapa-holiday-red"
      motif="✦"
      note="A cidade também entra no clima."
      count="6 achados"
      places={lugares}
    />
  );
}
