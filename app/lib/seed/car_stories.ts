import carDatabaseConnection from "@/app/lib/db";
import { CarData } from "@/app/data/cardata";

async function carStoryData() {
  // Extract story from every car
  const stories = CarData.cars.map((car) => ({
    carId: car.id,
    ...car.story,
  }));

  const db = await carDatabaseConnection();

  //insert table
  await db.exec(`
        
    CREATE TABLE IF NOT EXISTS car_stories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    headline TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL

        
        )
        
        `);

  //prepare for overrite and insert data

  const prepareDataBase = await db.prepare(`
    INSERT OR REPLACE INTO car_stories (
        
        headline,
        excerpt,
       content
     
    ) VALUES (
        ?, ?, ? 
    )
    `);

  // UPDATE OR MAKE DB NOW

  for (const story of stories) {
    await prepareDataBase.run(story.headline, story.excerpt, story.content);
  }

  await prepareDataBase.finalize();
  await db.close();
}

carStoryData().catch((err) => {
  console.error("database error", err);
  process.exitCode = 1;
});
