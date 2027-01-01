import carDatabaseConnection from "@/app/lib/db";
import { CarData } from "@/app/data/cardata";

async function carStorySpecification() {
  // Extract story from every car
  const specifications = CarData.cars.map((car) => ({
    carId: car.id,
    ...car.specifications,
  }));

  const db = await carDatabaseConnection();

  //insert table
  await db.exec(`
        
    CREATE TABLE IF NOT EXISTS car_specifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        engine TEXT NOT NULL,
        transmission TEXT NOT NULL,
        body_style TEXT NOT NULL,
        fuel_type TEXT NOT NULL,
        drivetrain TEXT NOT NULL
      )
        
        `);

  //prepare for overrite and insert data

  const prepareDataBase = await db.prepare(`
    INSERT INTO car_specifications (
        engine,
        transmission,
        body_style,
        fuel_type,
        drivetrain
      ) VALUES (?, ?, ?, ?, ?)
    `);

  // UPDATE OR MAKE DB NOW

  for (const specification of specifications) {
    await prepareDataBase.run(
      specification.engine,
      specification.transmission,
      specification.bodyStyle,
      specification.fuelType,
      specification.drivetrain,
    );
  }

  await prepareDataBase.finalize();
  console.log("car specification insert successfully!");
  await db.close();
}

carStorySpecification().catch((err) => {
  console.error("database error", err);
  process.exitCode = 1;
});
