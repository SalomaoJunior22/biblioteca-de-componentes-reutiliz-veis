
# Design System com Tailwind CSS (React + Vite)

Biblioteca de componentes reutilizáveis (Button, Badge, Input, Card e Alert),
estilizados com Tailwind CSS e controlados por props.

## Como rodar

```bash
npm install
npm run dev
```

## Componentes

- **Button**: variants `primary`, `secondary`, `danger`
- **Badge**: variants `default`, `info`, `success`, `danger`
- **Input**: props `label`, `error`, `placeholder`
- **Card**: props `title`, `description`
- **Alert**: variants `success`, `error`, `warning`

## Reflexão: vantagens e desvantagens do Tailwind CSS em relação ao CSS tradicional

### Vantagens

- **Agilidade**: estilizo direto no JSX, sem alternar entre arquivos.
- **Sem conflitos de nomes**: não preciso inventar nomes de classes nem me
  preocupar com CSS global sobrescrevendo estilos de outros componentes.
- **Consistência**: o sistema padronizado de espaçamentos, cores e tamanhos
  mantém o visual uniforme.
- **CSS enxuto**: apenas as classes usadas são geradas no build final.
- **Combina com componentização**: o estilo fica junto do componente, o que
  facilita a reutilização e a manutenção.

### Desvantagens

- **JSX poluído**: elementos com muitas classes ficam longos e difíceis de ler.
- **Curva de aprendizado**: é preciso aprender os nomes das classes utilitárias.
- **Classes dinâmicas**: não é possível montar nomes por interpolação
  (`bg-${cor}-500`), pois o Tailwind lê o código como texto. É preciso usar
  objetos de mapeamento com as classes completas.
- **Repetição**: sem abstrair em componentes, as mesmas combinações de classes
  se repetem pelo código.
- **Acoplamento**: estilo e estrutura ficam misturados, ao contrário da
  separação clássica entre HTML e CSS.

### Conclusão

O Tailwind funciona muito bem com React, pois os componentes reutilizáveis
resolvem o problema da repetição de classes. Para projetos pequenos ou times
com forte padrão de CSS tradicional, a escolha depende do contexto.
