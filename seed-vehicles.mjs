import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const connection = await mysql.createConnection(process.env.DATABASE_URL);

const vehicles = [
  { modelName: 'Toyota Corolla', plate: 'ABC-1234', dailyRate: 150.00 },
  { modelName: 'Honda Civic', plate: 'DEF-5678', dailyRate: 160.00 },
  { modelName: 'Hyundai HB20', plate: 'GHI-9012', dailyRate: 120.00 },
  { modelName: 'Volkswagen Gol', plate: 'JKL-3456', dailyRate: 110.00 },
  { modelName: 'Fiat Uno', plate: 'MNO-7890', dailyRate: 100.00 },
];

try {
  for (const vehicle of vehicles) {
    await connection.execute(
      'INSERT INTO vehicles (modelName, plate, status, dailyRate) VALUES (?, ?, ?, ?)',
      [vehicle.modelName, vehicle.plate, 'Disponível', vehicle.dailyRate]
    );
    console.log(`✓ Veículo ${vehicle.modelName} criado`);
  }
  console.log('\n✓ Seed concluído com sucesso!');
} catch (error) {
  console.error('Erro ao fazer seed:', error);
} finally {
  await connection.end();
}
