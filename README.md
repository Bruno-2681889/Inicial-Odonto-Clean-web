# OdontoCloud

Sistema web responsivo para clínicas odontológicas, feito em TypeScript com Next.js, Auth.js e armazenamento local em arquivo `.txt`.

## Armazenamento temporário

Por enquanto o projeto não precisa de conta MongoDB, Supabase ou outro banco na nuvem.

Os dados ficam em:

```text
data/db.txt
```

Esse arquivo funciona como um "bloco de notas estruturado": a extensão é `.txt`, mas o conteúdo interno segue o formato JSON para o app conseguir ler e gravar corretamente. Ele é bom para protótipo, estudo e testes locais, mas não deve ser usado como banco definitivo para uma clínica real com dados sensíveis.

## Módulos do MVP

- Login por e-mail e senha.
- Dashboard operacional.
- Agenda do dia.
- Cadastro inicial de pacientes.
- Prontuário clínico com evolução.
- Estrutura inicial para planos de tratamento e financeiro.

## Stack

- Next.js
- React
- TypeScript
- Auth.js
- Arquivo local `.txt` com conteúdo estruturado
- Lucide React

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Crie o arquivo `.env.local`:

```bash
cp .env.example .env.local
```

3. Configure pelo menos:

```bash
AUTH_SECRET=troque-por-uma-chave-grande-e-segura
AUTH_URL=http://localhost:3000
```

4. Crie o primeiro usuário admin:

```bash
npm run seed:admin
```

Por padrão, o seed cria o usuário admin e alguns dados de exemplo: pacientes, consultas e evoluções de prontuário.

Login padrão:

```text
E-mail: admin@odontocloud.local
Senha: admin123456
```

Você pode trocar antes de rodar usando estas variáveis no `.env.local`:

```bash
SEED_CLINIC_NAME=Minha Clinica
SEED_ADMIN_NAME=Seu Nome
SEED_ADMIN_EMAIL=seu-email@exemplo.com
SEED_ADMIN_PASSWORD=sua-senha-segura
```

5. Rode o projeto:

```bash
npm run dev
```

6. Acesse:

```text
http://localhost:3000
```

## APIs iniciais

- `GET /api/patients`
- `POST /api/patients`
- `GET /api/appointments?date=2026-05-06`
- `POST /api/appointments`
- `GET /api/clinical-records?patientId=...`
- `POST /api/clinical-records`
- `GET /api/export/patients`

Todas essas rotas exigem usuário logado.

## Sobre Excel

Excel é bom para visualizar e exportar dados, mas eu não recomendo usar `.xlsx` como banco principal do app. Para agora, JSON é mais simples e menos propenso a quebrar. Depois podemos adicionar exportação para CSV, que o Excel abre normalmente.

## Próximos passos recomendados

- Trocar os dados de exemplo do dashboard por dados reais do arquivo local.
- Criar telas separadas para pacientes, agenda e prontuário.
- Adicionar exportação CSV para abrir no Excel.
- Implementar odontograma interativo.
- Criar auditoria de alterações no prontuário para LGPD.
- Migrar para banco na nuvem quando o MVP fizer sentido.
