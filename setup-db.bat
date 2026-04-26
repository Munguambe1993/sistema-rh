@echo off
echo Configurando banco de dados PostgreSQL para Sistema RH...
echo.

REM Criar banco de dados
echo Criando banco de dados 'sistema_rh'...
createdb sistema_rh
if %errorlevel% neq 0 (
    echo ERRO: Falha ao criar banco de dados. Verifique se PostgreSQL está instalado e rodando.
    pause
    exit /b 1
)

REM Executar script de inicialização
echo Executando script de inicialização...
psql -d sistema_rh -f database/init.sql
if %errorlevel% neq 0 (
    echo ERRO: Falha ao executar script SQL.
    pause
    exit /b 1
)

echo.
echo ✅ Banco de dados configurado com sucesso!
echo.
echo Departamentos criados:
echo - Recursos Humanos
echo - Tecnologia da Informação
echo - Financeiro
echo - Marketing
echo - Vendas
echo.
pause