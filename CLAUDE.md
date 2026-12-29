# Giro Novabrink

Programa web interno da Novabrink. A pessoa escolhe o canal de venda (começando pela Amazon), anexa os relatórios brutos e baixa a planilha "Giro" que alimenta o BI da diretoria.

## Divisão de trabalho
- Backend: src/lib/giro/** e src/app/api/**. Escrito à mão pelo Mateus, em modo de estudo. NUNCA crie, edite, mova ou refatore arquivos nessas pastas, nem para corrigir erro ou "ajudar". Se precisar de algo de lá, pare e diga o que precisa.
- Frontend: src/app/page.tsx, src/app/layout.tsx, src/components/** e src/lib/api/**. Pode criar e editar.

## Stack
Next.js (App Router) + TypeScript + Tailwind + shadcn/ui. Componentes shadcn novos: npx shadcn@latest add <nome>.

## Regras
- Textos da interface em português do Brasil.
- Nenhuma biblioteca nova sem perguntar antes.
- Os componentes nunca chamam fetch direto: toda comunicação com o backend passa por src/lib/api/giroClient.ts.
- Antes de terminar: npm run lint e npx tsc --noEmit sem erros, e npm run test continua passando.
- No final, explique arquivo por arquivo o que criou e por quê. O Mateus revisa tudo.

## Quem usa
Pessoas do time comercial, sem perfil técnico. A tela precisa se explicar sozinha.
