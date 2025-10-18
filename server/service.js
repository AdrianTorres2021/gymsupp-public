const Service = require('node-windows').Service;

// Ruta al script principal de tu backend
const svc = new Service({
  name: 'GymSupp-Backend',
  description: 'Servicio Node.js para el backend de GymSupp',
  script: 'C:\\Users\\Administrador\\gymsupp\\server\\src\\index.js',
  nodeOptions: [
    '--harmony',
    '--max_old_space_size=200'
  ]
});

svc.on('install', () => {
  console.log('✅ Servicio instalado correctamente');
  svc.start();
});

svc.on('alreadyinstalled', () => {
  console.log('⚠️ El servicio ya estaba instalado');
});

svc.on('start', () => {
  console.log('🚀 Servicio iniciado');
});

svc.install();
