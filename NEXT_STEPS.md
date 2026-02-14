# NEXT STEPS - Pokétch Color Changer

## Status Atual

### Implementado
- Sprite SVG de fundo (152px × 36px) com marcações
- Quadrado SVG separado (32px × 32px)
- Recoloração dinâmica de ambos os SVGs
- Sistema de 7 paletas funcionando
- Thumb se move, background fica fixo
- CSS com image-rendering pixelated

### Problema Atual
O slider ainda usa o `<input type="range">` padrão do navegador, que:
- Tem um botão/controle visível
- Não integra perfeitamente com o SVG
- Aparência não é 100% fiel ao Pokétch original

## Próximos Passos

### 1. Remover o Input Range Nativo
**Objetivo**: Criar um slider customizado sem o input padrão do navegador

**Tarefas**:
- [ ] Substituir `<input type="range">` por uma `<div>` customizada
- [ ] Implementar detecção de cliques/toques na área do slider
- [ ] Calcular posição baseada no clique (0-6 steps)
- [ ] Mover o quadrado SVG manualmente via JavaScript
- [ ] Adicionar suporte a drag & drop
- [ ] Implementar navegação por teclado (setas ← →)

**Arquivos a Modificar**:
- `index.html` - Mudar estrutura HTML do slider
- `colorChanger.js` - Adicionar lógica de interação customizada
- `styles.css` - Remover estilos de input range

---

### 2. Criar Slider Customizado com SVG

**Estrutura HTML Proposta**:
```html
<div class="color-changer">
    <div class="color-slider-custom" id="color-slider-custom">
        <!-- Background: sprite com marcações -->
        <div class="slider-track">
            <img src="background_sprite.svg" class="track-sprite" />
        </div>
        
        <!-- Quadrado que se move -->
        <div class="slider-thumb" id="slider-thumb">
            <img src="selector_square.svg" class="thumb-sprite" />
        </div>
    </div>
</div>
```

**CSS Proposto**:
```css
.color-slider-custom {
    position: relative;
    width: 152px;
    height: 36px;
    cursor: pointer;
}

.slider-track {
    position: absolute;
    width: 100%;
    height: 100%;
    pointer-events: none;
}

.slider-thumb {
    position: absolute;
    width: 32px;
    height: 32px;
    top: 2px;
    left: 2px; /* Posição inicial */
    transition: left 0.2s ease;
    cursor: grab;
}

.slider-thumb:active {
    cursor: grabbing;
}
```

**JavaScript Proposto**:
```javascript
const slider = document.getElementById('color-slider-custom');
const thumb = document.getElementById('slider-thumb');
const steps = 7;

// Posições dos steps (em pixels)
const stepPositions = [2, 22, 42, 62, 82, 102, 122];
let currentStep = 0;

// Click na trilha
slider.addEventListener('click', (e) => {
    const rect = slider.getBoundingClientRect();
    const x = e.clientX - rect.left;
    
    // Encontrar o step mais próximo
    currentStep = Math.round((x / rect.width) * (steps - 1));
    currentStep = Math.max(0, Math.min(steps - 1, currentStep));
    
    updateThumbPosition();
    applyPalette(currentStep);
});

// Drag & Drop
let isDragging = false;

thumb.addEventListener('mousedown', (e) => {
    isDragging = true;
    e.preventDefault();
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    const rect = slider.getBoundingClientRect();
    const x = e.clientX - rect.left;
    
    currentStep = Math.round((x / rect.width) * (steps - 1));
    currentStep = Math.max(0, Math.min(steps - 1, currentStep));
    
    updateThumbPosition();
    applyPalette(currentStep);
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});

// Teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && currentStep > 0) {
        currentStep--;
        updateThumbPosition();
        applyPalette(currentStep);
    }
    if (e.key === 'ArrowRight' && currentStep < steps - 1) {
        currentStep++;
        updateThumbPosition();
        applyPalette(currentStep);
    }
});

function updateThumbPosition() {
    thumb.style.left = stepPositions[currentStep] + 'px';
}
```

---

### 3. Integração Completa com SVGs

**Objetivo**: Usar os SVGs diretamente no DOM (não como background-image)

**Vantagens**:
- Melhor controle sobre os elementos
- Possibilidade de animar partes individuais
- Mais fácil de estilizar com CSS
- Recoloração via CSS filters ou preenchimento direto

**Estrutura Proposta**:
```html
<div class="color-slider-custom">
    <!-- SVG da sprite inline -->
    <svg class="track-sprite" width="152" height="36">
        <path class="track-bg" d="..." fill="var(--c-dark)" />
        <path class="track-marks" d="..." fill="var(--c-soft)" />
    </svg>
    
    <!-- Quadrado como SVG inline -->
    <svg class="thumb-sprite" width="32" height="32" style="left: 2px;">
        <path class="thumb-fill" d="..." fill="var(--c-soft)" />
        <path class="thumb-border" d="..." fill="var(--c-thumb-dark)" />
        <path class="thumb-base" d="..." fill="var(--c-mid)" />
    </svg>
</div>
```

**Vantagens desta Abordagem**:
- CSS variables aplicam cores diretamente nos `fill`
- Sem necessidade de recolorir SVGs via JavaScript
- Mais performático
- Mais fácil de manter

---

### 4. Touch Support (Mobile)

**Tarefas**:
- [ ] Adicionar event listeners de touch
- [ ] Testar em dispositivos móveis
- [ ] Ajustar área de toque (mínimo 44px × 44px)
- [ ] Feedback visual ao tocar

**Código**:
```javascript
slider.addEventListener('touchstart', handleTouchStart);
slider.addEventListener('touchmove', handleTouchMove);
slider.addEventListener('touchend', handleTouchEnd);

function handleTouchStart(e) {
    const touch = e.touches[0];
    // ... lógica similar ao mousedown
}
```

---

### 5. Acessibilidade (A11y)

**Tarefas**:
- [ ] Adicionar `role="slider"`
- [ ] Adicionar `aria-valuenow`, `aria-valuemin`, `aria-valuemax`
- [ ] Adicionar `aria-label` descritivo
- [ ] Suporte completo a teclado
- [ ] Focus visual claro
- [ ] Anúncios de mudança para screen readers

**Exemplo**:
```html
<div 
    class="color-slider-custom" 
    role="slider" 
    aria-valuenow="0"
    aria-valuemin="0"
    aria-valuemax="6"
    aria-label="Color palette selector. Use arrow keys to change."
    tabindex="0"
>
    ...
</div>
```

---

### 6. Melhorias Visuais

**Tarefas**:
- [ ] Adicionar som ao mudar de cor (opcional)
- [ ] Animação mais suave do quadrado
- [ ] Efeito de "snap" ao soltar (encaixar no step)
- [ ] Indicador visual do step atual
- [ ] Transição de cores mais suave na interface

---

### 7. Polimento Final

**Tarefas**:
- [ ] Testar em todos os navegadores (Chrome, Firefox, Safari, Edge)
- [ ] Testar em dispositivos móveis (iOS, Android)
- [ ] Validar HTML/CSS
- [ ] Otimizar performance
- [ ] Documentar API pública
- [ ] Criar exemplos de uso

---

## Prioridade de Implementação

### Alta Prioridade (Essencial)
1. Remover input range nativo - Base para tudo
2. Criar slider customizado - Funcionalidade core
3. Integração com SVGs inline - Visual correto

### Média Prioridade (Importante)
4. Touch support - Experiência mobile
5. Acessibilidade - Uso universal
6. Melhorias visuais - Polish

### Baixa Prioridade (Nice to Have)
7. Polimento final - Refinamentos

---

## Meta Final

Um slider color changer que:
- Não usa input range nativo
- Usa SVGs inline com CSS variables
- Quadrado se move suavemente
- Funciona em mobile e desktop
- É acessível via teclado e screen readers
- Visual 100% fiel ao Pokétch original

---

## Arquivos a Criar/Modificar

### Novos Arquivos
- `custom-slider.js` - Lógica do slider customizado
- `custom-slider.css` - Estilos específicos do slider
- `tests/slider.test.js` - Testes unitários (opcional)

### Arquivos a Modificar
- `index.html` - Nova estrutura HTML
- `colorChanger.js` - Adaptar para slider customizado
- `styles.css` - Remover estilos de input range
- `demo.html` - Atualizar demo

### Arquivos a Manter
- `selector_square.svg` - Pode ser inlined
- Paletas de cores - Mantém como está
- Estrutura geral do projeto

---

## Critérios de Sucesso

### Funcional
- [ ] Quadrado se move ao clicar na trilha
- [ ] Drag & drop funciona suavemente
- [ ] Setas do teclado mudam a paleta
- [ ] Touch funciona em mobile
- [ ] Paletas mudam corretamente

### Visual
- [ ] Aparência idêntica ao Pokétch
- [ ] Animações suaves e naturais
- [ ] Cores corretas em todas as paletas
- [ ] Rendering pixelado mantido

### Performance
- [ ] Sem lag ao arrastar
- [ ] Recoloração instantânea
- [ ] FPS estável (60fps)

### Compatibilidade
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari
- [ ] iOS Safari
- [ ] Android Chrome

---

## Recursos Úteis

- [Creating Custom Form Controls](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/slider_role)
- [Touch Events API](https://developer.mozilla.org/en-US/docs/Web/API/Touch_events)
- [CSS Variables](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [SVG Manipulation](https://developer.mozilla.org/en-US/docs/Web/SVG)

---

**Última Atualização**: 2026-02-13  
**Status**: Prontos para implementação