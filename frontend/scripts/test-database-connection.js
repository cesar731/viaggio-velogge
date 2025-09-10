const mysql = require("mysql2/promise")

// Configuración de la base de datos
const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "Viaggio_Velogge",
  port: Number.parseInt(process.env.DB_PORT || "3306"),
}

async function testDatabaseConnection() {
  let connection

  try {
    console.log("🔄 Conectando a la base de datos...")
    console.log("Configuración:", {
      host: dbConfig.host,
      user: dbConfig.user,
      database: dbConfig.database,
      port: dbConfig.port,
    })

    connection = await mysql.createConnection(dbConfig)
    console.log("✅ Conexión exitosa a MySQL")

    // Probar inserción en tabla usuarios
    console.log("\n🔄 Probando inserción en tabla usuarios...")
    const userResult = await connection.execute(
      `
      INSERT INTO usuarios (nombre_usuario, email, contrasena_hash, nombre, apellido, rol_id)
      VALUES (?, ?, ?, ?, ?, ?)
    `,
      ["test_user", "test@example.com", "hash123", "Test", "User", 2],
    )

    console.log("✅ Usuario insertado correctamente:", userResult[0])
    const userId = userResult[0].insertId

    // Probar inserción en tabla asesorias
    console.log("\n🔄 Probando inserción en tabla asesorias...")
    const advisoryResult = await connection.execute(
      `
      INSERT INTO asesorias (usuario_id, asunto, mensaje)
      VALUES (?, ?, ?)
    `,
      [userId, "Consulta de prueba", "Este es un mensaje de prueba"],
    )

    console.log("✅ Asesoría insertada correctamente:", advisoryResult[0])

    // Probar inserción en tabla galeria_usuarios
    console.log("\n🔄 Probando inserción en tabla galeria_usuarios...")
    const galleryResult = await connection.execute(
      `
      INSERT INTO galeria_usuarios (usuario_id, titulo, descripcion, marca, modelo, año, imagen_url)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
      [
        userId,
        "Mi Auto de Prueba",
        "Descripción de prueba",
        "Toyota",
        "Corolla",
        2020,
        "https://example.com/image.jpg",
      ],
    )

    console.log("✅ Entrada de galería insertada correctamente:", galleryResult[0])

    // Verificar que los datos se insertaron
    console.log("\n🔄 Verificando datos insertados...")

    const [users] = await connection.execute("SELECT COUNT(*) as count FROM usuarios")
    const [advisories] = await connection.execute("SELECT COUNT(*) as count FROM asesorias")
    const [gallery] = await connection.execute("SELECT COUNT(*) as count FROM galeria_usuarios")
    const [cars] = await connection.execute("SELECT COUNT(*) as count FROM automoviles")
    const [accessories] = await connection.execute("SELECT COUNT(*) as count FROM accesorios")

    console.log("📊 Resumen de datos en las tablas:")
    console.log(`   - Usuarios: ${users[0].count}`)
    console.log(`   - Asesorías: ${advisories[0].count}`)
    console.log(`   - Galería: ${gallery[0].count}`)
    console.log(`   - Automóviles: ${cars[0].count}`)
    console.log(`   - Accesorios: ${accessories[0].count}`)

    // Limpiar datos de prueba
    console.log("\n🔄 Limpiando datos de prueba...")
    await connection.execute("DELETE FROM galeria_usuarios WHERE usuario_id = ?", [userId])
    await connection.execute("DELETE FROM asesorias WHERE usuario_id = ?", [userId])
    await connection.execute("DELETE FROM usuarios WHERE usuario_id = ?", [userId])
    console.log("✅ Datos de prueba eliminados")

    console.log("\n🎉 ¡Todas las pruebas pasaron exitosamente!")
    console.log("✅ La base de datos está funcionando correctamente")
  } catch (error) {
    console.error("❌ Error en la prueba de base de datos:", error)

    if (error.code === "ECONNREFUSED") {
      console.error("💡 Solución: Verifica que MySQL esté ejecutándose")
    } else if (error.code === "ER_ACCESS_DENIED_ERROR") {
      console.error("💡 Solución: Verifica las credenciales en .env.local")
    } else if (error.code === "ER_BAD_DB_ERROR") {
      console.error('💡 Solución: Verifica que la base de datos "ViaggioVelogge" exista')
    }
  } finally {
    if (connection) {
      await connection.end()
      console.log("🔌 Conexión cerrada")
    }
  }
}

// Ejecutar la prueba
testDatabaseConnection()
