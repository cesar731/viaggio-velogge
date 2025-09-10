-- ViaggioVelogge Database Setup
-- Create database and initial tables

CREATE DATABASE IF NOT EXISTS Viaggio_Velogge;
USE Viaggio_Velogge;

-- Tabla de roles de usuario
CREATE TABLE roles (
    rol_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_rol VARCHAR(50) NOT NULL UNIQUE,
    descripcion TEXT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de permisos
CREATE TABLE permisos (
    permiso_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_permiso VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT,
    modulo VARCHAR(50) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de asignación de permisos a roles
CREATE TABLE rol_permisos (
    rol_permiso_id INT AUTO_INCREMENT PRIMARY KEY,
    rol_id INT NOT NULL,
    permiso_id INT NOT NULL,
    fecha_asignacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (rol_id) REFERENCES roles(rol_id) ON DELETE CASCADE,
    FOREIGN KEY (permiso_id) REFERENCES permisos(permiso_id) ON DELETE CASCADE,
    UNIQUE KEY unique_rol_permiso (rol_id, permiso_id)
);

-- Tabla de usuarios
CREATE TABLE usuarios (
    usuario_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_usuario VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    contrasena_hash VARCHAR(255) NOT NULL,
    nombre VARCHAR(50),
    apellido VARCHAR(50),
    telefono VARCHAR(20),
    direccion TEXT,
    rol_id INT DEFAULT 2,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    es_administrador BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (rol_id) REFERENCES roles(rol_id)
);

-- Tabla para categorías de vehículos
CREATE TABLE categorias_vehiculos (
    categoria_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_categoria VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de automóviles
CREATE TABLE automoviles (
    auto_id INT AUTO_INCREMENT PRIMARY KEY,
    categoria_id INT,
    marca VARCHAR(50) NOT NULL,
    modelo VARCHAR(50) NOT NULL,
    año INT NOT NULL,
    precio DECIMAL(12,2),
    motor VARCHAR(100),
    caballos_fuerza INT,
    torque INT,
    aceleracion_0_100 DECIMAL(4,2),
    velocidad_maxima INT,
    transmision VARCHAR(50),
    traccion VARCHAR(50),
    tipo_combustible VARCHAR(50),
    consumo_ciudad DECIMAL(4,2),
    consumo_autopista DECIMAL(4,2),
    capacidad_pasajeros INT,
    peso DECIMAL(8,2),
    longitud DECIMAL(6,2),
    ancho DECIMAL(6,2),
    altura DECIMAL(6,2),
    descripcion TEXT,
    imagen_principal_url VARCHAR(255),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY auto_unico (marca, modelo, año),
    FOREIGN KEY (categoria_id) REFERENCES categorias_vehiculos(categoria_id)
);

-- Tabla de imágenes de autos
CREATE TABLE imagenes_autos (
    imagen_id INT AUTO_INCREMENT PRIMARY KEY,
    auto_id INT NOT NULL,
    imagen_url VARCHAR(255) NOT NULL,
    es_principal BOOLEAN DEFAULT FALSE,
    descripcion_imagen VARCHAR(100),
    FOREIGN KEY (auto_id) REFERENCES automoviles(auto_id) ON DELETE CASCADE
);

-- Tabla de categorías de accesorios
CREATE TABLE categorias_accesorios (
    categoria_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    descripcion TEXT,
    categoria_padre_id INT,
    FOREIGN KEY (categoria_padre_id) REFERENCES categorias_accesorios(categoria_id) ON DELETE SET NULL
);

-- Tabla de accesorios
CREATE TABLE accesorios (
    accesorio_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    categoria_id INT,
    precio DECIMAL(10,2) NOT NULL,
    cantidad_inventario INT NOT NULL DEFAULT 0,
    codigo_sku VARCHAR(50) UNIQUE,
    imagen_url VARCHAR(255),
    es_destacado BOOLEAN DEFAULT FALSE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (categoria_id) REFERENCES categorias_accesorios(categoria_id) ON DELETE SET NULL
);

-- Tabla de compatibilidad de accesorios
CREATE TABLE compatibilidad_accesorios (
    compatibilidad_id INT AUTO_INCREMENT PRIMARY KEY,
    accesorio_id INT NOT NULL,
    auto_marca VARCHAR(50),
    auto_modelo VARCHAR(50),
    auto_año_desde INT,
    auto_año_hasta INT,
    notas TEXT,
    FOREIGN KEY (accesorio_id) REFERENCES accesorios(accesorio_id) ON DELETE CASCADE
);

-- Tabla de carritos de compras
CREATE TABLE carritos_compras (
    carrito_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT,
    sesion_id VARCHAR(100),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON DELETE CASCADE
);

-- Tabla de items del carrito
CREATE TABLE items_carrito (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    carrito_id INT NOT NULL,
    auto_id INT NULL,
    accesorio_id INT NULL,
    cantidad INT NOT NULL DEFAULT 1,
    precio_unitario DECIMAL(12,2) NOT NULL,
    FOREIGN KEY (carrito_id) REFERENCES carritos_compras(carrito_id) ON DELETE CASCADE,
    FOREIGN KEY (auto_id) REFERENCES automoviles(auto_id) ON DELETE CASCADE,
    FOREIGN KEY (accesorio_id) REFERENCES accesorios(accesorio_id) ON DELETE CASCADE,
    CHECK (auto_id IS NOT NULL OR accesorio_id IS NOT NULL)
);

-- Tabla de pedidos
CREATE TABLE pedidos (
    pedido_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT,
    fecha_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    monto_total DECIMAL(12,2) NOT NULL,
    estado VARCHAR(20) DEFAULT 'pendiente',
    direccion_envio TEXT,
    direccion_facturacion TEXT,
    metodo_pago VARCHAR(50),
    numero_seguimiento VARCHAR(100),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON DELETE SET NULL
);

-- Tabla de detalles del pedido
CREATE TABLE detalles_pedido (
    detalle_pedido_id INT AUTO_INCREMENT PRIMARY KEY,
    pedido_id INT NOT NULL,
    accesorio_id INT NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(12,2) NOT NULL,
    FOREIGN KEY (pedido_id) REFERENCES pedidos(pedido_id) ON DELETE CASCADE,
    FOREIGN KEY (accesorio_id) REFERENCES accesorios(accesorio_id) ON DELETE CASCADE
);

-- Tabla de asesorías
CREATE TABLE asesorias (
    asesoria_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT,
    auto_id INT,
    asunto VARCHAR(100) NOT NULL,
    mensaje TEXT NOT NULL,
    respuesta TEXT,
    estado VARCHAR(20) DEFAULT 'pendiente',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON DELETE SET NULL,
    FOREIGN KEY (auto_id) REFERENCES automoviles(auto_id) ON DELETE SET NULL
);

-- Tabla de comparaciones guardadas
CREATE TABLE comparaciones_guardadas (
    comparacion_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    nombre VARCHAR(100),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON DELETE CASCADE
);

-- Tabla de autos en comparación
CREATE TABLE autos_comparacion (
    auto_comparacion_id INT AUTO_INCREMENT PRIMARY KEY,
    comparacion_id INT NOT NULL,
    auto_id INT NOT NULL,
    FOREIGN KEY (comparacion_id) REFERENCES comparaciones_guardadas(comparacion_id) ON DELETE CASCADE,
    FOREIGN KEY (auto_id) REFERENCES automoviles(auto_id) ON DELETE CASCADE
);

-- Tabla de asignación de vehículos a asesores
CREATE TABLE asesor_vehiculos (
    asesor_vehiculo_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    auto_id INT NOT NULL,
    fecha_asignacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON DELETE CASCADE,
    FOREIGN KEY (auto_id) REFERENCES automoviles(auto_id) ON DELETE CASCADE,
    UNIQUE KEY unique_asesor_vehiculo (usuario_id, auto_id)
);

-- Tabla de registro de actividades
CREATE TABLE log_actividades (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    accion VARCHAR(100) NOT NULL,
    modulo VARCHAR(50) NOT NULL,
    detalles TEXT,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON DELETE CASCADE
);

-- Tabla de galería de usuarios
CREATE TABLE galeria_usuarios (
    galeria_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    titulo VARCHAR(100) NOT NULL,
    descripcion TEXT,
    marca VARCHAR(50) NOT NULL,
    modelo VARCHAR(50) NOT NULL,
    año INT NOT NULL,
    imagen_url VARCHAR(255) NOT NULL,
    estado VARCHAR(20) DEFAULT 'pendiente',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON DELETE CASCADE
);
