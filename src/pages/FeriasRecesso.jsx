import React from 'react';
import TrailPage from '../components/TrailPage';

const lugares = [
  {
    id: 'wet-n-wild-ferias',
    nome: "Wet'n Wild",
    bairro: 'Itupeva',
    categoria: 'Parque aquático',
    preco: 'R$ 79 a R$ 149 · ingresso pago',
    descricao: 'Parque aquático com piscinas, toboáguas e atrações para diferentes idades, ideal para um dia em família ou com amigos. Geralmente funciona das 10h às 17h durante a semana e, em alguns fins de semana, até as 18h; consulte o calendário. Crianças de até 1 ano e 11 meses não pagam quando acompanhadas por adulto com ingresso regular.',
    coords: [-23.0958, -47.0008],
    endereco: 'Estrada Serra Azul, 1000, Itupeva, SP',
    mapUrl: 'https://maps.app.goo.gl/Jpe5a3VTg24xdGubA?g_st=ic',
    infoUrl: 'https://wetnwild.com.br/',
    infoLabel: 'Site oficial',
  },
  {
    id: 'aguas-de-lindoia-ferias',
    nome: 'Águas de Lindóia',
    bairro: 'Circuito das Águas Paulista',
    categoria: 'Cidade turística',
    preco: 'Atrações gratuitas e pagas',
    descricao: 'Destino de águas termais, paisagens naturais e lazer. Visite a Praça Adhemar de Barros, o Balneário Municipal, o Morro do Cruzeiro (Cristo Redentor), o Circuito das Montanhas e a Fazenda Morro Pelado. Praças e pontos de contemplação são opções gratuitas; balneário e atividades de aventura são pagos.',
    coords: [-22.4736, -46.6314],
    endereco: 'Águas de Lindóia, SP',
    mapUrl: 'https://maps.app.goo.gl/R7yudsfNTtsenLXF6?g_st=ic',
    infoUrl: 'https://www.turismopaulista.tur.br/aguasdelindoia',
    infoLabel: 'Guia turístico',
  },
  {
    id: 'embu-ferias',
    nome: 'Embu das Artes',
    bairro: 'Centro',
    categoria: 'Arte e história',
    preco: 'Passeio gratuito · compras e alimentação pagos',
    descricao: 'Cidade de artesanato, gastronomia, arte e construções históricas. Conheça a Feira de Artes e Artesanato, o Centro Histórico, o Museu de Arte Sacra dos Jesuítas, o Parque do Lago Francisco Rizzo e a Casa do Artesão. A feira acontece aos sábados, domingos e feriados, das 10h às 18h.',
    coords: [-23.6503, -46.8522],
    endereco: 'Largo 21 de Abril, Centro, Embu das Artes, SP',
    mapUrl: 'https://maps.app.goo.gl/SD6cQuiyjke8dkr26?g_st=ic',
    infoUrl: 'https://cidadeembudasartes.sp.gov.br/turismo/atrativos/',
    infoLabel: 'Guia turístico',
  },
  {
    id: 'guararema-ferias',
    nome: 'Guararema',
    bairro: 'Centro e região',
    categoria: 'História e passeio',
    preco: 'Parques gratuitos · atividades podem ser pagas',
    descricao: "Cidade charmosa com atrações históricas, espaços ao ar livre e decoração especial de Natal. Visite o Recanto do Américo (Pau D'Alho), o Parque Municipal Ilha Grande, a Estação Ferroviária e passeio de trem, os mirantes e o centro histórico, além do Parque Municipal da Pedra Montada. O passeio de trem e algumas atividades têm cobrança própria.",
    coords: [-23.4141, -46.0352],
    endereco: 'Guararema, SP',
    mapUrl: 'https://maps.app.goo.gl/DWjdo4xBjiBbWy7x9?g_st=ic',
    infoUrl: 'https://guararema.sp.gov.br/turismo/',
    infoLabel: 'Guia turístico',
  },
];

export default function FeriasRecesso() {
  return (
    <TrailPage
      eyebrow="Férias e recesso · São Paulo e região"
      title="Férias para"
      highlight="descobrir."
      description="Sugestões de destinos para aproveitar as férias, descansar, conhecer novos lugares e fazer passeios em família ou com amigos. Confirme horários, valores e condições antes de viajar."
      accent="bg-mapa-holiday-purple"
      motif="☀"
      note="Uma pausa também é descoberta."
      count="4 achados"
      places={lugares}
    />
  );
}
