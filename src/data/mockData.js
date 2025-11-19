// src/data/sigelData.js
// Datos simulados para el Sistema SIGEL - Zárate (Plato, Magdalena)

// Coordenadas centrales del corregimiento de Zárate (Plato, Magdalena)
export const zarateLocation = {
  lat: 9.72905,
  lng: -74.68250,
  zoom: 15
};

// 15 Sensores IoT distribuidos en puntos críticos alrededor del casco de Zárate
export const sensors = [
  { id: 1,  name: "Sensor Centro Comunitario",         lat: 9.72905, lng: -74.68250, type: "voltage", status: "normal",  voltage: 220.5, current: 45.2, temperature: 28.5, lastUpdate: new Date().toISOString() },
  { id: 2,  name: "Sensor Escuela Principal",          lat: 9.73110, lng: -74.68120, type: "voltage", status: "warning", voltage: 205.3, current: 38.7, temperature: 31.2, lastUpdate: new Date().toISOString() },
  { id: 3,  name: "Sensor Centro de Salud",            lat: 9.72820, lng: -74.68340, type: "voltage", status: "normal",  voltage: 218.9, current: 42.1, temperature: 29.8, lastUpdate: new Date().toISOString() },
  { id: 4,  name: "Sensor Zona Residencial Norte",     lat: 9.73200, lng: -74.68400, type: "current", status: "normal",  voltage: 221.2, current: 51.3, temperature: 27.6, lastUpdate: new Date().toISOString() },
  { id: 5,  name: "Sensor Zona Residencial Sur",       lat: 9.72690, lng: -74.68300, type: "current", status: "critical", voltage: 195.4, current: 62.8, temperature: 35.4, lastUpdate: new Date().toISOString() },
  { id: 6,  name: "Sensor Iglesia",                    lat: 9.72970, lng: -74.68190, type: "voltage", status: "normal",  voltage: 219.7, current: 35.9, temperature: 28.1, lastUpdate: new Date().toISOString() },
  { id: 7,  name: "Sensor Tienda Comunitaria",         lat: 9.72930, lng: -74.68410, type: "current", status: "normal",  voltage: 220.8, current: 48.5, temperature: 30.2, lastUpdate: new Date().toISOString() },
  { id: 8,  name: "Sensor Transformador 1",            lat: 9.73040, lng: -74.68360, type: "temperature", status: "warning", voltage: 220.1, current: 75.3, temperature: 42.8, lastUpdate: new Date().toISOString() },
  { id: 9,  name: "Sensor Transformador 2",            lat: 9.72780, lng: -74.68210, type: "temperature", status: "normal",  voltage: 221.5, current: 68.2, temperature: 38.5, lastUpdate: new Date().toISOString() },
  { id: 10, name: "Sensor Transformador 3",            lat: 9.73090, lng: -74.68140, type: "temperature", status: "normal",  voltage: 219.8, current: 71.4, temperature: 39.2, lastUpdate: new Date().toISOString() },
  { id: 11, name: "Sensor Zona Comercial",             lat: 9.72960, lng: -74.68390, type: "voltage", status: "normal",  voltage: 220.3, current: 54.7, temperature: 29.5, lastUpdate: new Date().toISOString() },
  { id: 12, name: "Sensor Zona Industrial",            lat: 9.73150, lng: -74.68500, type: "current", status: "warning", voltage: 218.5, current: 85.3, temperature: 33.8, lastUpdate: new Date().toISOString() },
  { id: 13, name: "Sensor Paneles Solares",           lat: 9.72870, lng: -74.68180, type: "solar", status: "normal",  voltage: 48.5, current: 12.3, temperature: 45.2, solarProduction: 4.2, lastUpdate: new Date().toISOString() },
  { id: 14, name: "Sensor Casa Comunal",              lat: 9.72990, lng: -74.68280, type: "voltage", status: "normal",  voltage: 221.1, current: 39.8, temperature: 28.9, lastUpdate: new Date().toISOString() },
  { id: 15, name: "Sensor Entrada Principal",         lat: 9.73100, lng: -74.68270, type: "voltage", status: "normal",  voltage: 220.6, current: 43.2, temperature: 27.8, lastUpdate: new Date().toISOString() }
];

// Alertas del sistema (sin cambios en contenido)
export const alerts = [
  { id: 1, type: "critical", title: "Sobrecarga detectada",  description: "Sensor Zona Residencial Sur reporta corriente superior a 60A", location: "Zona Sur", timestamp: new Date(Date.now()-300000).toISOString(), resolved: false },
  { id: 2, type: "warning",  title: "Voltaje bajo",         description: "Sensor Escuela Principal reporta voltaje de 205V (min: 207V)", location: "Escuela Principal", timestamp: new Date(Date.now()-600000).toISOString(), resolved: false },
  { id: 3, type: "warning",  title: "Temperatura elevada",  description: "Transformador 1 alcanzó 42.8°C (umbral: 40°C)", location: "Transformador 1", timestamp: new Date(Date.now()-900000).toISOString(), resolved: false },
  { id: 4, type: "info",     title: "Mantenimiento programado", description: "Revisión preventiva sector norte programada para mañana", location: "Zona Norte", timestamp: new Date(Date.now()-1800000).toISOString(), resolved: false }
];

// Datos históricos de consumo (últimas 24 horas)
export const consumptionData = [
  { hour: "00:00", consumption: 145, voltage: 220 },
  { hour: "01:00", consumption: 132, voltage: 221 },
  { hour: "02:00", consumption: 128, voltage: 220 },
  { hour: "03:00", consumption: 125, voltage: 219 },
  { hour: "04:00", consumption: 130, voltage: 220 },
  { hour: "05:00", consumption: 142, voltage: 221 },
  { hour: "06:00", consumption: 168, voltage: 218 },
  { hour: "07:00", consumption: 195, voltage: 217 },
  { hour: "08:00", consumption: 215, voltage: 216 },
  { hour: "09:00", consumption: 228, voltage: 215 },
  { hour: "10:00", consumption: 235, voltage: 214 },
  { hour: "11:00", consumption: 242, voltage: 213 },
  { hour: "12:00", consumption: 248, voltage: 212 },
  { hour: "13:00", consumption: 245, voltage: 213 },
  { hour: "14:00", consumption: 238, voltage: 214 },
  { hour: "15:00", consumption: 232, voltage: 215 },
  { hour: "16:00", consumption: 225, voltage: 216 },
  { hour: "17:00", consumption: 218, voltage: 217 },
  { hour: "18:00", consumption: 235, voltage: 215 },
  { hour: "19:00", consumption: 252, voltage: 213 },
  { hour: "20:00", consumption: 248, voltage: 214 },
  { hour: "21:00", consumption: 235, voltage: 216 },
  { hour: "22:00", consumption: 198, voltage: 218 },
  { hour: "23:00", consumption: 165, voltage: 220 }
];

// Estadísticas generales
export const statistics = {
  totalUsers: 250,
  activeUsers: 248,
  totalSensors: 15,
  activeSensors: 15,
  averageVoltage: 218.5,
  totalConsumption: 4847.5,
  solarProduction: 4.2,
  uptime: 99.5,
  interruptions: 2,
  avgResponseTime: 45
};

// Medidores inteligentes (muestra de 10 hogares)
export const smartMeters = [
  { id: "M001", user: "Familia Martínez", consumption: 145.3, status: "normal", lastReading: new Date().toISOString() },
  { id: "M002", user: "Familia González", consumption: 168.7, status: "normal", lastReading: new Date().toISOString() },
  { id: "M003", user: "Familia Rodríguez", consumption: 132.5, status: "normal", lastReading: new Date().toISOString() },
  { id: "M004", user: "Familia López", consumption: 198.2, status: "high", lastReading: new Date().toISOString() },
  { id: "M005", user: "Familia García", consumption: 125.8, status: "normal", lastReading: new Date().toISOString() },
  { id: "M006", user: "Familia Hernández", consumption: 156.4, status: "normal", lastReading: new Date().toISOString() },
  { id: "M007", user: "Familia Pérez", consumption: 142.9, status: "normal", lastReading: new Date().toISOString() },
  { id: "M008", user: "Familia Sánchez", consumption: 178.6, status: "normal", lastReading: new Date().toISOString() },
  { id: "M009", user: "Familia Ramírez", consumption: 112.3, status: "low", lastReading: new Date().toISOString() },
  { id: "M010", user: "Familia Torres", consumption: 165.1, status: "normal", lastReading: new Date().toISOString() }
];
