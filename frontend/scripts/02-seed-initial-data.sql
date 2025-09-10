-- Seed initial data for ViaggioVelogge
USE Viaggio_Velogge;

-- Insertar roles básicos
INSERT INTO roles (nombre_rol, descripcion) VALUES
('administrador', 'Acceso completo al sistema'),
('usuario', 'Usuario estándar con acceso básico'),
('asesor', 'Asesor de ventas con permisos especiales');

-- Insertar permisos básicos
INSERT INTO permisos (nombre_permiso, descripcion, modulo) VALUES
('crear_auto', 'Crear nuevos automóviles', 'automoviles'),
('editar_auto', 'Editar información de automóviles', 'automoviles'),
('eliminar_auto', 'Eliminar automóviles', 'automoviles'),
('ver_auto', 'Ver información de automóviles', 'automoviles'),
('gestionar_usuarios', 'Gestionar usuarios del sistema', 'usuarios'),
('responder_asesorias', 'Responder consultas de asesoría', 'asesorias'),
('ver_asesorias', 'Ver consultas de asesoría', 'asesorias'),
('comprar_accesorios', 'Comprar accesorios', 'accesorios'),
('gestionar_inventario', 'Gestionar inventario de accesorios', 'accesorios');

-- Asignar permisos a roles
-- Administrador: todos los permisos
INSERT INTO rol_permisos (rol_id, permiso_id) 
SELECT 1, permiso_id FROM permisos;

-- Usuario: permisos básicos
INSERT INTO rol_permisos (rol_id, permiso_id) VALUES
(2, 4), -- ver_auto
(2, 7), -- ver_asesorias
(2, 8); -- comprar_accesorios

-- Asesor: permisos de gestión de autos y asesorías
INSERT INTO rol_permisos (rol_id, permiso_id) VALUES
(3, 1), -- crear_auto
(3, 2), -- editar_auto
(3, 3), -- eliminar_auto
(3, 4), -- ver_auto
(3, 6), -- responder_asesorias
(3, 7); -- ver_asesorias

-- Insertar categorías de vehículos
INSERT INTO categorias_vehiculos (nombre_categoria, descripcion) VALUES
('Sedán', 'Vehículos sedán de lujo y deportivos'),
('SUV', 'Vehículos utilitarios deportivos'),
('Deportivo', 'Automóviles deportivos y superdeportivos'),
('Convertible', 'Vehículos convertibles y cabrio'),
('Eléctrico', 'Vehículos eléctricos y híbridos'),
('Clásico', 'Automóviles clásicos y de colección');

-- Insertar categorías de accesorios
INSERT INTO categorias_accesorios (nombre, descripcion) VALUES
('Exterior', 'Accesorios para el exterior del vehículo'),
('Interior', 'Accesorios para el interior del vehículo'),
('Performance', 'Accesorios de rendimiento y tuning'),
('Seguridad', 'Accesorios de seguridad y protección'),
('Audio', 'Sistemas de audio y entretenimiento'),
('Iluminación', 'Sistemas de iluminación LED y xenón');

-- Agregando usuarios de ejemplo con diferentes roles
-- Insertar usuarios de ejemplo
INSERT INTO usuarios (nombre_usuario, email, contrasena_hash, nombre, apellido, rol_id, es_administrador) VALUES
('admin', 'admin@viaggiovelogge.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Administrador', 'Sistema', 1, TRUE),
('asesor1', 'asesor@viaggiovelogge.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Carlos', 'Mendoza', 3, FALSE),
('usuario1', 'usuario@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'María', 'García', 2, FALSE);

-- Insertar algunos automóviles de ejemplo
INSERT INTO automoviles (categoria_id, marca, modelo, año, precio, motor, caballos_fuerza, torque, aceleracion_0_100, velocidad_maxima, transmision, traccion, tipo_combustible, consumo_ciudad, consumo_autopista, capacidad_pasajeros, peso, longitud, ancho, altura, descripcion, imagen_principal_url) VALUES
(3, 'Ferrari', '488 GTB', 2023, 280000.00, 'V8 Biturbo', 661, 760, 3.0, 330, 'Automática 7 velocidades', 'Trasera', 'Gasolina', 15.2, 10.8, 2, 1475.0, 4.57, 1.95, 1.21, 'Superdeportivo italiano con motor V8 biturbo y tecnología de punta', 'https://via.placeholder.com/600x400?text=Ferrari+488+GTB'),
(1, 'BMW', 'M5 Competition', 2023, 120000.00, 'V8 Biturbo', 617, 750, 3.3, 305, 'Automática 8 velocidades', 'Integral', 'Gasolina', 12.8, 8.9, 5, 1855.0, 4.97, 1.90, 1.47, 'Sedán deportivo de alto rendimiento con tracción integral', 'https://via.placeholder.com/600x400?text=BMW+M5+Competition'),
(2, 'Porsche', 'Cayenne Turbo', 2023, 150000.00, 'V8 Biturbo', 541, 770, 3.9, 286, 'Automática 8 velocidades', 'Integral', 'Gasolina', 14.1, 10.2, 5, 2175.0, 4.93, 1.98, 1.70, 'SUV deportivo de lujo con capacidades todoterreno', 'https://via.placeholder.com/600x400?text=Porsche+Cayenne+Turbo'),
(5, 'Tesla', 'Model S Plaid', 2023, 135000.00, 'Eléctrico Triple Motor', 1020, 1420, 2.1, 322, 'Automática 1 velocidad', 'Integral', 'Eléctrico', 0.0, 0.0, 5, 2162.0, 5.02, 1.96, 1.43, 'Sedán eléctrico de ultra alto rendimiento con autonomía extendida', 'https://via.placeholder.com/600x400?text=Tesla+Model+S+Plaid'),
(3, 'Lamborghini', 'Huracán EVO', 2023, 250000.00, 'V10 Atmosférico', 630, 600, 2.9, 325, 'Automática 7 velocidades', 'Integral', 'Gasolina', 16.5, 11.2, 2, 1422.0, 4.52, 1.93, 1.17, 'Superdeportivo con motor V10 atmosférico y tracción integral', 'https://via.placeholder.com/600x400?text=Lamborghini+Huracan'),
(4, 'Mercedes-Benz', 'SL 63 AMG', 2023, 180000.00, 'V8 Biturbo', 577, 800, 3.6, 315, 'Automática 9 velocidades', 'Trasera', 'Gasolina', 13.5, 9.8, 2, 1810.0, 4.70, 1.92, 1.35, 'Convertible de lujo con techo retráctil y motor AMG', 'https://via.placeholder.com/600x400?text=Mercedes+SL+63+AMG');

-- Insertar algunos accesorios de ejemplo
INSERT INTO accesorios (nombre, descripcion, categoria_id, precio, cantidad_inventario, codigo_sku, imagen_url, es_destacado) VALUES
('Llantas Forjadas 20"', 'Llantas forjadas de aleación ligera 20 pulgadas', 1, 2500.00, 50, 'LLF-20-001', 'https://via.placeholder.com/300x200?text=Llantas', TRUE),
('Sistema Audio Premium', 'Sistema de audio premium con subwoofer y amplificador', 5, 3500.00, 25, 'AUD-PREM-001', 'https://via.placeholder.com/300x200?text=Audio+Premium', TRUE),
('Kit Aerodinámico Carbono', 'Kit aerodinámico completo en fibra de carbono', 1, 4200.00, 15, 'AERO-CARB-001', 'https://via.placeholder.com/300x200?text=Kit+Aerodinamico', FALSE),
('Asientos Deportivos Recaro', 'Asientos deportivos con soporte lateral mejorado', 2, 1800.00, 30, 'ASIEN-REC-001', 'https://via.placeholder.com/300x200?text=Asientos+Recaro', TRUE),
('Luces LED Adaptativas', 'Sistema de iluminación LED adaptativo inteligente', 6, 1200.00, 40, 'LED-ADAPT-001', 'https://via.placeholder.com/300x200?text=Luces+LED', FALSE),
('Escape Deportivo Akrapovic', 'Sistema de escape deportivo en titanio', 3, 2800.00, 20, 'ESC-AKRA-001', 'https://via.placeholder.com/300x200?text=Escape+Deportivo', TRUE),
('Volante Alcantara', 'Volante deportivo forrado en alcantara', 2, 850.00, 35, 'VOL-ALC-001', 'https://via.placeholder.com/300x200?text=Volante+Alcantara', FALSE),
('Frenos Brembo', 'Sistema de frenos de alto rendimiento Brembo', 3, 3200.00, 18, 'FREN-BREM-001', 'https://via.placeholder.com/300x200?text=Frenos+Brembo', TRUE);

-- Agregando datos de ejemplo para asesorías
-- Insertar asesorías de ejemplo
INSERT INTO asesorias (usuario_id, auto_id, asunto, mensaje, estado) VALUES
(3, 1, 'Consulta sobre Ferrari 488 GTB', 'Me interesa conocer más detalles sobre el mantenimiento y costos operativos del Ferrari 488 GTB. ¿Podrían proporcionarme información detallada?', 'pendiente'),
(3, 2, 'Financiamiento BMW M5', 'Quisiera información sobre opciones de financiamiento para el BMW M5 Competition. ¿Qué planes tienen disponibles?', 'pendiente'),
(3, 4, 'Tesla Model S - Autonomía', 'Tengo dudas sobre la autonomía real del Tesla Model S Plaid en condiciones de manejo deportivo. ¿Podrían aclararme esto?', 'respondida');

-- Agregando datos de ejemplo para carritos y galería
-- Insertar carritos de ejemplo
INSERT INTO carritos_compras (usuario_id) VALUES (3);

-- Insertar items en carrito
INSERT INTO items_carrito (carrito_id, accesorio_id, cantidad, precio_unitario) VALUES
(1, 1, 1, 2500.00),
(1, 4, 2, 1800.00);

-- Insertar entradas de galería de ejemplo
INSERT INTO galeria_usuarios (usuario_id, titulo, descripcion, marca, modelo, año, imagen_url, estado) VALUES
(3, 'Mi BMW M3 Modificado', 'BMW M3 con modificaciones de performance y estética. Kit aerodinámico completo y escape deportivo.', 'BMW', 'M3', 2021, 'https://via.placeholder.com/600x400?text=BMW+M3+Modificado', 'aprobada'),
(3, 'Porsche 911 Turbo S', 'Mi Porsche 911 Turbo S con llantas forjadas y sistema de audio premium instalado.', 'Porsche', '911 Turbo S', 2022, 'https://via.placeholder.com/600x400?text=Porsche+911+Turbo+S', 'pendiente');
