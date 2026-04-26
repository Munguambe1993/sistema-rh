# Script para configurar banco de dados PostgreSQL
Write-Host "Configurando banco de dados PostgreSQL para Sistema RH..." -ForegroundColor Green
Write-Host ""

# Criar banco de dados
Write-Host "Criando banco de dados 'sistema_rh'..." -ForegroundColor Yellow
try {
    createdb sistema_rh
    if ($LASTEXITCODE -ne 0) {
        throw "Falha ao criar banco de dados"
    }
} catch {
    Write-Host "ERRO: Falha ao criar banco de dados. Verifique se PostgreSQL está instalado e rodando." -ForegroundColor Red
    Read-Host "Pressione Enter para continuar"
    exit 1
}

# Executar script de inicialização
Write-Host "Executando script de inicialização..." -ForegroundColor Yellow
try {
    psql -d sistema_rh -f database/init.sql
    if ($LASTEXITCODE -ne 0) {
        throw "Falha ao executar script SQL"
    }
} catch {
    Write-Host "ERRO: Falha ao executar script SQL." -ForegroundColor Red
    Read-Host "Pressione Enter para continuar"
    exit 1
}

Write-Host ""
Write-Host "✅ Banco de dados configurado com sucesso!" -ForegroundColor Green
Write-Host ""
Write-Host "Departamentos criados:" -ForegroundColor Cyan
Write-Host "- Recursos Humanos"
Write-Host "- Tecnologia da Informação"
Write-Host "- Financeiro"
Write-Host "- Marketing"
Write-Host "- Vendas"
Write-Host ""
Read-Host "Pressione Enter para continuar"