import carDatabaseConnection from "@/app/lib/db";
import { CarData } from "@/app/data/cardata";

async function carData() {
  const db = await carDatabaseConnection();

  //insert table
  await db.exec(`
        
    CREATE TABLE IF NOT EXISTS cars (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    year INTEGER,
    make TEXT NOT NULL,
    model TEXT NOT NULL,
    category TEXT,
    price REAL NOT NULL,
    currency TEXT DEFAULT 'USD',
    tagline TEXT,
    description TEXT,
    image TEXT,
    gallery TEXT

        
        )
        
        `);

  //prepare for overrite and insert data

  const prepareDataBase = await db.prepare(`
    INSERT OR REPLACE INTO cars (
        id,
        slug,
        name,
        year,
        make,
        model,
        category,
        price,
        currency,
        tagline,
        description,
        image,
        gallery
    ) VALUES (
        ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    )
    `);

  // UPDATE OR MAKE DB NOW

  for (const car of CarData.cars) {
    await prepareDataBase.run(
      car.id,
      car.slug,
      car.name,
      car.year,
      car.make,
      car.model,
      car.category,
      car.price,
      car.currency,
      car.tagline,
      car.description,
      car.image,
      JSON.stringify(car.gallery),
    );
  }

  await prepareDataBase.finalize();
  await db.close();
}

carData().catch((err) => {
  console.error("database error", err);
  process.exitCode = 1;
});
