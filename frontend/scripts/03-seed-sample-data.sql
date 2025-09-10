-- Insert sample data for development and testing

-- Insert sample users (passwords should be hashed in real implementation)
INSERT INTO users (id, email, full_name, role, phone) VALUES
    ('550e8400-e29b-41d4-a716-446655440001', 'admin@autoportfolio.com', 'Admin Usuario', 'admin', '+1234567890'),
    ('550e8400-e29b-41d4-a716-446655440002', 'asesor1@autoportfolio.com', 'Carlos Mendez', 'advisor', '+1234567891'),
    ('550e8400-e29b-41d4-a716-446655440003', 'asesor2@autoportfolio.com', 'Ana Rodriguez', 'advisor', '+1234567892'),
    ('550e8400-e29b-41d4-a716-446655440004', 'usuario1@example.com', 'Juan Perez', 'user', '+1234567893'),
    ('550e8400-e29b-41d4-a716-446655440005', 'usuario2@example.com', 'Maria Garcia', 'user', '+1234567894');

-- Insert sample cars
INSERT INTO cars (make, model, year, price, mileage, fuel_type, transmission, engine_size, horsepower, color, description, features, images, created_by) VALUES
    ('BMW', 'Serie 3', 2023, 45000.00, 5000, 'Gasolina', 'Automática', '2.0L Turbo', 255, 'Negro', 'Sedán deportivo de lujo con tecnología avanzada', '["Navegación GPS", "Asientos de cuero", "Techo solar", "Sistema de sonido premium"]', '["https://placeholder.svg?height=400&width=600&query=BMW Serie 3 negro"]', '550e8400-e29b-41d4-a716-446655440002'),
    ('Mercedes-Benz', 'Clase C', 2023, 48000.00, 3000, 'Gasolina', 'Automática', '2.0L Turbo', 258, 'Blanco', 'Elegancia y performance en perfecta armonía', '["MBUX", "Asientos climatizados", "Cámara 360°", "Piloto automático"]', '["https://placeholder.svg?height=400&width=600&query=Mercedes Clase C blanco"]', '550e8400-e29b-41d4-a716-446655440002'),
    ('Audi', 'A4', 2022, 42000.00, 8000, 'Gasolina', 'Automática', '2.0L TFSI', 248, 'Gris', 'Tecnología quattro y diseño sofisticado', '["Virtual Cockpit", "Asientos deportivos", "Bang & Olufsen", "Faros LED Matrix"]', '["https://placeholder.svg?height=400&width=600&query=Audi A4 gris"]', '550e8400-e29b-41d4-a716-446655440003'),
    ('Tesla', 'Model 3', 2023, 52000.00, 1000, 'Eléctrico', 'Automática', 'Motor eléctrico', 283, 'Rojo', 'El futuro de la movilidad eléctrica', '["Autopilot", "Pantalla táctil 15\"", "Carga rápida", "Actualizaciones OTA"]', '["https://placeholder.svg?height=400&width=600&query=Tesla Model 3 rojo"]', '550e8400-e29b-41d4-a716-446655440002'),
    ('Porsche', '911', 2023, 125000.00, 2000, 'Gasolina', 'Manual', '3.0L Turbo', 379, 'Azul', 'Icono deportivo alemán de alta performance', '["Sport Chrono", "PASM", "Bose Surround", "Asientos deportivos Plus"]', '["https://placeholder.svg?height=400&width=600&query=Porsche 911 azul"]', '550e8400-e29b-41d4-a716-446655440003');

-- Insert sample accessories
INSERT INTO accessories (name, description, price, category, brand, stock_quantity, images, specifications, compatible_makes) VALUES
    ('Tapetes de Cuero Premium', 'Tapetes de cuero genuino con bordado personalizado', 299.99, 'Interior', 'LuxuryAuto', 50, '["https://placeholder.svg?height=300&width=400&query=tapetes cuero premium"]', '{"material": "Cuero genuino", "color": "Negro/Marrón", "personalizable": true}', '["BMW", "Mercedes-Benz", "Audi"]'),
    ('Sistema de Escape Deportivo', 'Escape de acero inoxidable para mayor rendimiento', 1299.99, 'Performance', 'SportTech', 25, '["https://placeholder.svg?height=300&width=400&query=escape deportivo acero"]', '{"material": "Acero inoxidable", "ganancia_hp": "15-20", "sonido": "Deportivo"}', '["BMW", "Audi", "Mercedes-Benz"]'),
    ('Llantas Deportivas 19"', 'Llantas de aleación ligera con diseño deportivo', 2499.99, 'Exterior', 'WheelPro', 20, '["https://placeholder.svg?height=300&width=400&query=llantas deportivas 19 pulgadas"]', '{"tamaño": "19x8.5", "material": "Aleación", "peso": "12kg", "acabado": "Grafito"}', '["BMW", "Audi", "Mercedes-Benz"]'),
    ('Cargador Inalámbrico', 'Base de carga inalámbrica para smartphones', 149.99, 'Tecnología', 'TechAuto', 100, '["https://placeholder.svg?height=300&width=400&query=cargador inalambrico auto"]', '{"potencia": "15W", "compatibilidad": "Qi", "instalacion": "Plug & Play"}', '["Tesla", "BMW", "Mercedes-Benz", "Audi"]'),
    ('Kit de Iluminación LED', 'Luces LED interiores con control RGB', 199.99, 'Interior', 'LightTech', 75, '["https://placeholder.svg?height=300&width=400&query=luces LED RGB interior auto"]', '{"colores": "16 millones", "control": "App móvil", "instalacion": "DIY"}', '["BMW", "Mercedes-Benz", "Audi", "Tesla"]);

-- Insert sample consultations
INSERT INTO consultations (user_id, advisor_id, subject, message, status, priority) VALUES
    ('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440002', 'Consulta sobre BMW Serie 3', 'Estoy interesado en el BMW Serie 3 2023. ¿Podrían darme más información sobre las opciones de financiamiento?', 'pending', 'medium'),
    ('550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440003', 'Comparación Tesla vs BMW', 'Necesito ayuda para decidir entre un Tesla Model 3 y un BMW Serie 3. ¿Cuáles son las principales diferencias?', 'in_progress', 'high'),
    ('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440002', 'Accesorios para Audi A4', 'Quiero personalizar mi Audi A4. ¿Qué accesorios recomiendan para mejorar el performance?', 'completed', 'low');

-- Insert sample user gallery items
INSERT INTO user_gallery (user_id, title, description, car_make, car_model, car_year, images, likes_count) VALUES
    ('550e8400-e29b-41d4-a716-446655440004', 'Mi BMW M3 Modificado', 'Después de 6 meses de modificaciones, aquí está el resultado final', 'BMW', 'M3', 2021, '["https://placeholder.svg?height=400&width=600&query=BMW M3 modificado tuning", "https://placeholder.svg?height=400&width=600&query=BMW M3 interior modificado"]', 15),
    ('550e8400-e29b-41d4-a716-446655440005', 'Tesla Model S en la Montaña', 'Road trip épico con mi Tesla por las montañas', 'Tesla', 'Model S', 2022, '["https://placeholder.svg?height=400&width=600&query=Tesla Model S montaña paisaje", "https://placeholder.svg?height=400&width=600&query=Tesla Model S cargando supercharger"]', 23),
    ('550e8400-e29b-41d4-a716-446655440004', 'Porsche 911 Track Day', 'Día de pista con mi 911 Carrera S', 'Porsche', '911', 2023, '["https://placeholder.svg?height=400&width=600&query=Porsche 911 pista racing", "https://placeholder.svg?height=400&width=600&query=Porsche 911 cockpit racing"]', 31);
