# Fluid UI

Componentes de vidro e movimento do Fluid OS para páginas HTML, aplicações web e Electron. Abra index.html para experimentar. Para ler o guia sem internet, abra guia.html. Os arquivos em dist já estão compilados. Não é preciso instalar dependências para usá-los.

## 1. Comece com um arquivo

Copie dist/fluid.js para a pasta do seu HTML. Salve este exemplo como teste.html e abra com dois cliques. O script já inclui estilos, ícones internos dos efeitos e shaders. O próprio conteúdo dos botões é definido pelo seu HTML.

~~~html
<!doctype html>
<html lang="pt-BR">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script defer src="./fluid.js"></script>
<body style="background:linear-gradient(120deg,#b4dfff,#e5dcff);min-height:100vh">
  <button class="fl-button" type="button" data-fluid-toggle="opcoes"
          data-fluid-pressure>Opções</button>
  <div id="opcoes" class="fl-glass fl-dropdown" hidden>
    <label>Som <input class="fl-switch" type="checkbox" role="switch" checked></label>
    <button type="button" class="fl-button" data-fluid-close>Concluir</button>
  </div>
</body>
</html>
~~~

A biblioteca se inicializa quando o DOM está pronto. Não carregue as duas distribuições na mesma página. Para usar a API global em outro script, coloque ambos com defer na ordem correta ou aguarde DOMContentLoaded.

## 2. Link público e módulos

Para publicar a pasta biblioteca como raiz de um repositório, inclua dist no commit, crie uma tag v1.0.0 e habilite uma hospedagem estática, por exemplo GitHub Pages. Troque os nomes abaixo pelo usuário e repositório reais. Se a pasta continuar dentro de outro projeto, acrescente biblioteca/ antes de dist/. Estes são modelos de URL, não endereços já publicados.

~~~html
<!-- GitHub Pages -->
<script defer src="https://USUARIO.github.io/REPOSITORIO/dist/fluid.js"></script>

<!-- Alternativa pelo jsDelivr com versão fixa -->
<script defer src="https://cdn.jsdelivr.net/gh/USUARIO/REPOSITORIO@v1.0.0/dist/fluid.js"></script>
~~~

O link exige conexão para o primeiro acesso. Para garantir funcionamento offline, sirva ou empacote uma cópia local. Evite URLs de visualização /blob/ do GitHub. Em Electron, use o arquivo local no renderer. Para Vue, React, Vite ou outro projeto com módulos, importe a versão ESM no cliente.

~~~js
import * as Fluid from './dist/fluid.mjs'
const controller = Fluid.bind('#abrir', '#janela')
await controller.open()
await controller.close()
controller.destroy()
~~~

Use um servidor HTTP local para módulos, pois o navegador pode bloquear importações em file://. Em SSR carregue o módulo apenas após a montagem no navegador. Em telas dinâmicas use Fluid.init(container) após inserir o HTML, e controller.destroy() antes de remover o par. A inicialização procura os descendentes do container.

## 3. Dropdown e janela

O valor de data-fluid-toggle é o id sem #. Coloque hidden no painel para iniciar fechado. O conteúdo acompanha a superfície durante a abertura e o recolhimento. Um segundo clique durante o movimento reverte a trajetória com inércia. Esc fecha o painel. O dropdown também fecha ao clicar fora.

~~~html
<button class="fl-button" data-fluid-toggle="filtros"
        data-fluid-placement="top">Filtros</button>
<div id="filtros" hidden class="fl-glass fl-dropdown"
     data-fluid-duration="520" data-fluidity="1.1">
  <label>Somente favoritos <input type="checkbox" class="fl-switch" role="switch"></label>
  <button class="fl-button" data-fluid-close>Aplicar</button>
</div>

<button class="fl-button" data-fluid-toggle="janela">Abrir janela</button>
<div id="janela" hidden class="fl-glass fl-window" data-fluid-magnet
     role="dialog" aria-labelledby="titulo">
  <h2 id="titulo" data-fluid-drag>Minha janela</h2>
  <div class="fl-scroll">Arraste o título para mover esta janela.</div>
  <button class="fl-button" data-fluid-close>Guardar</button>
</div>
~~~

Use auto, top ou bottom em data-fluid-placement. O modo auto escolhe o lado com espaço. As janelas ficam centralizadas por padrão. Posicione os painéis diretamente no body, longe de ancestrais com transform ou overflow que possam recortá-los. A janela é não modal. Para um modal completo gerencie o foco e a inatividade do fundo no aplicativo.

## 4. Controlar pelo JavaScript

Se precisar de opções JS, omita data-fluid-toggle nesse botão e use bind uma vez. O método recebe seletores CSS ou elementos. Um painel tem um único acionador registrado. Chamar bind de novo devolve o controlador existente.

~~~js
const painel = Fluid.bind('#botao', '#painel', {
  placement: 'bottom',
  outside: true,
  duration: 470,
  fluidity: 1.15,
  quality: 'auto'
})
document.querySelector('#painel').addEventListener('fluid:open', () => {
  console.log('Painel aberto')
})
~~~

- open(), close() e toggle() devolvem Promise<boolean>. O resultado é false quando a operação é revertida ou os elementos estão desconectados.
- isOpen informa o destino atual mesmo durante a transição. Os eventos fluid:open e fluid:close são emitidos ao terminar.
- destroy() remove a ligação. Fluid.finish() conclui a transição de janela ativa.
- duration ou data-fluid-duration define milissegundos. O padrão é 480 na abertura e 360 ao guardar. Zero desativa a transição.
- fluidity ou data-fluidity aceita de 0 a 1.3. O padrão é 1. Valores maiores aumentam ondulação e atraso.
- quality ou data-fluid-quality aceita auto ou light. O modo leve usa o conteúdo ao vivo com escala, deslocamento e elasticidade.

## 5. Botões, switches e sliders

~~~html
<button class="fl-button" data-fluid-pressure data-fluid-magnet
        style="--fluid-color:#8042ed">Pressione aqui</button>
<label>Notificações <input class="fl-switch" type="checkbox" role="switch"></label>
<label>Volume <input class="fl-range" type="range" min="0" max="100" value="70"></label>
~~~

Use eventos nativos click, input e change. O switch mantém checked, disabled e navegação por teclado. Ao alterar um range por código, dispare o evento input para sincronizar o preenchimento. Em formulários use type="button" nos botões que não enviam dados.

- data-fluid-pressure afunda a superfície no ponto pressionado com mouse, toque ou caneta. Reserva o filtro CSS durante a pressão.
- data-fluid-magnet aplica atração e tensão superficial. Em painéis fl-glass deforma o contorno. Evite overflow:hidden no painel e prefira um filho fl-scroll.
- data-fluid-wall identifica um fundo fotográfico com background-image em um elemento fixo que cobre a tela. A lente da borda usa essa imagem quando disponível.

## 6. Inclinação e profundidade

~~~html
<div id="cartao" data-fluid-tilt="16" data-fluid-depth="8"
     style="padding:30px;border-radius:22px;background:#315afa;color:white;
            --fluid-x:7deg;--fluid-y:-10deg;--fluid-side:#1841af">
  <strong>Cartão com relevo</strong>
</div>
~~~

~~~js
Fluid.depth('#cartao', 12)
const removerInclinacao = Fluid.tilt('#cartao', 18)
~~~

A inclinação usa perspectiva CSS, de 0 a 45 graus. Os filhos diretos recebem translateZ. A espessura é uma extrusão visual de 0 a 32 camadas de sombra, com direção ajustada à inclinação. Use Fluid.depth(elemento, 0) para remover e removerInclinacao() para desligar o rastreamento. Para preservar transformações existentes use um contêiner exclusivo.

## 7. União líquida e dock

~~~html
<div class="fl-group">
  <button class="fl-button" style="--fluid-color:#f23986">A</button>
  <button class="fl-button" style="--fluid-color:#643aff">B</button>
</div>
<div class="fl-dock fl-glass" data-fluidity="1">
  <button aria-label="Arquivos"><i class="fl-button" data-fluid-depth="4">A</i></button>
  <button aria-label="Notas"><i class="fl-button" data-fluid-depth="4">N</i></button>
</div>
~~~

Passe entre os botões do grupo para fundir os contornos. Use fl-vertical junto com fl-group para empilhar. Deixe de 8 a 20 px de espaço. O dock usa um elemento i por botão para levantar o centro sem soltar as laterais. Fluid.dock(elemento) inicializa um dock montado dinamicamente. Use grupos e docks separados.

## 8. Redimensionar, derreter e cursor

~~~js
Fluid.resize('#painel', el => el.classList.toggle('grande'))
const pararCursor = Fluid.cursor(document.body, '#122344')
pararCursor()
await Fluid.melt(document.querySelector('#cartao'), () => {
  document.querySelector('#cartao strong').textContent = 'Atualizado'
}, 1500)
~~~

Defina a classe grande no seu CSS com outra largura ou altura. A alteração de layout em resize deve ser síncrona. O retorno pode ser uma Animation ou undefined. O cursor acompanha o mouse com uma cauda elástica e respeita campos editáveis. O efeito melt captura a aparência anterior e chama a função durante a animação. Sem WebGL, chama a função diretamente. Use um alvo com fundo próprio e uma atualização síncrona.

## 9. Tema

~~~css
:root {
  --fluid-color: #2266ee;
  --fluid-radius: 20px;
  --fluid-opacity: .74;
  --fluid-blur: 16px;
  --fluid-perspective: 900px;
  --fluid-lift: 9px;
  --fluid-z: 10000;
}
~~~

Aplique data-fluid-theme="dark" no painel ou em um ancestral para vidro escuro. Use cores hexadecimais de seis dígitos para sincronizar a cor do shader. O vidro fica mais visível sobre fundos com contraste.

## 10. Compatibilidade e desempenho

- A distribuição clássica funciona via file://. A biblioteca não busca arquivos remotos. Imagens e fontes externas que você adicionar continuam dependendo de suas próprias URLs.
- O modo completo usa WebGL2, Popover e uma captura SVG do DOM. A captura é aproximada para pseudoelementos, fontes personalizadas, imagens externas, vídeos, iframes e canvas. Use light nesses casos. O DOM real volta ao fim da animação.
- Há um renderizador compartilhado para painéis. Ao iniciar uma transição em outro painel a anterior é concluída. Redimensionar ou rolar a página também encerra a transição.
- O modo de movimento reduzido do sistema desativa as animações principais. Use botões reais, rótulos e contraste adequado.
- Se houver política CSP restritiva, verifique a permissão para os estilos inseridos e imagens data:. Não use HTML de origem desconhecida.
- Para recompilar a partir do código-fonte use npm install e npm run build dentro de biblioteca. No repositório do Fluid OS com dependências presentes, execute node biblioteca/build.mjs na raiz. Para os testes, execute node biblioteca/test.mjs na raiz com Playwright e Chrome disponíveis.
