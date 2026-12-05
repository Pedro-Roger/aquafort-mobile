# Roteiro de aceite em aparelho real — app mobile Aquafort (Contrato 004, T3.6)

Objetivo: provar em um celular Android real que o técnico de campo consegue registrar offline e que os dados chegam ao ERP web após sincronizar.

## Pré-requisitos

- Build de produção (AAB pela Play Console, teste interno) ou `preview` (APK) instalado. Build e contas Expo/Google: Pedro.
- API e web Aquafort no ar, com usuário técnico ativo e pelo menos 1 viveiro berçário e 1 de engorda com ciclo ativo.
- Um segundo usuário ativo na fazenda (para testar o responsável).

## Passos

| # | Ação | Resultado esperado | OK? |
|---|---|---|---|
| 1 | Abrir o app com internet e fazer login | Home carrega; fazenda ativa aparece no menu | |
| 2 | Tocar em Sync e aguardar | Viveiros, ciclos, produtos e usuários carregados (seletores preenchidos) | |
| 3 | Ativar modo avião | Barra de sync indica offline | |
| 4 | Qualidade de água: registrar 5 parâmetros num viveiro | Salvo; item "Pendente" na fila (Outbox) | |
| 5 | Trato: 20 kg, trocar responsável para o segundo usuário | Salvo; aviso de kg não sincronizados no viveiro | |
| 6 | Biometria em berçário: informar 250 PL/g; repetir usando o toggle "Peso médio (g)" com 0,004; deixar "Nº de amostras" vazio | Ambos salvos sem erro | |
| 7 | Biometria em engorda: peso médio 12,5 g | Campo mostra "Peso médio (g)", sem toggle | |
| 8 | Mortalidade: 15 mortos com causa | Aparece na aba Mortalidade como "Pendente" | |
| 9 | Fechar o app à força e reabrir (ainda offline) | Os 5 registros continuam na fila | |
| 10 | Desativar modo avião e puxar para atualizar | Fila esvazia; itens "Sincronizado"; nenhum "Erro" | |
| 11 | Abrir o ERP web na mesma fazenda | Os 5 registros aparecem: trato com o segundo usuário como responsável; biometrias de berçário com peso médio 0,004 g; amostras em branco | |
| 12 | Repetir sync (puxar de novo) | Nenhum registro duplicado no web | |

## Registro

Aparelho / Android: ______  Versão do app: ______  Data: ______  Executado por: ______

Problemas encontrados: ______
