CREATE TABLE departamentos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL
);

CREATE TABLE colaboradores (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE,
    cargo VARCHAR(100),
    salario DECIMAL(10, 2),
    data_admissao DATE DEFAULT CURRENT_DATE,
    id_departamento INTEGER REFERENCES departamentos(id)
);

-- Inserir departamentos de exemplo
INSERT INTO departamentos (nome) VALUES
('Recursos Humanos'),
('Tecnologia da Informação'),
('Financeiro'),
('Marketing'),
('Vendas');