# LOB1059 — Fundamentos de Matemática

Protótipo independente de landing page de apoio à disciplina LOB1059 da Escola de Engenharia de Lorena (USP). A estrutura curricular foi baseada no programa Júpiter fornecido para a disciplina (ativação em 01/01/2027).

## Conteúdo
- Seis módulos que organizam os 24 tópicos de aula.
- Simulador interativo de função quadrática, sem dependências externas.
- Layout responsivo e controles acessíveis por teclado.

## Executar localmente
Abra `index.html` diretamente no navegador ou use a extensão Live Server do VS Code. Nenhuma instalação de pacotes é necessária.

## Publicar
Com aprovação para publicação: repositório GitHub > Settings > Pages > Build and deployment > Deploy from a branch > main > /(root) > Save.

> Nota: este repositório não constitui portal oficial da USP. Não inclua dados pessoais de estudantes, materiais protegidos sem autorização ou credenciais.

## Atividade realizada

- Personalização das cores, mantendo a estrutura do material original.
- Simulador com atualização dos coeficientes, fórmula simplificada, raízes reais, vértice e tratamento de funções afins e constantes.
- Atividade de funções com correção e resolução.
- Histórico Git local na branch `main`.

## Testes
Execute `node tests/laboratorio.test.cjs` (opcional, requer Node.js). Foram verificados por testes de lógica os coeficientes, raízes, vértice, atualização do desenho, restauração e feedback. A estrutura HTML e os links internos foram verificados. O teste visual em navegador real não pôde ser concluído neste ambiente; verifique a página em seu navegador e em viewport móvel antes de publicar.

## Enviar ao GitHub
O ZIP de entrega inclui a pasta oculta `.git` com o histórico local. Após extrair, abra a pasta no VS Code. Crie um repositório vazio no GitHub, inicialmente privado, com o nome `lob1059-fundamentos-matematica`. No terminal, dentro da pasta, execute:

```bash
git config user.name "Seu Nome"
git config user.email "seu-email@example.com"
git status
git log --oneline
git remote add origin https://github.com/USUARIO/lob1059-fundamentos-matematica.git
git push -u origin main
```

Troque USUARIO pelo seu login. Os commits de preparação têm identidade genérica, não simulam a autoria do estudante. Após autorizar a publicação, configure o GitHub Pages conforme a seção Publicar. O projeto não está publicado remotamente.
