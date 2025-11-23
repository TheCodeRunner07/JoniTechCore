// Data for each component (edit texts as needed)
/* Note: Replace/put images in assets/ folder with names: cpu.jpg, gpu.jpg, ram.jpg, storage.jpg, mobo.jpg, psu.jpg, case.jpg, cooling.jpg, peripherals.jpg, network.jpg */
const COMPONENTS = {
  cpu: {
    title: 'CPU — Processor',
    subtitle: 'Core • Processing',
    specs: {
      'Role': 'Central Processing Unit',
      'Examples': 'Intel Core i5/i7, AMD Ryzen 5/7',
      'Things to Consider': 'Cores, frequency (GHz), TDP, socket',
      'Tip': 'For gaming: 6-8 cores; for creative work: 8+'
    },
    desc: 'The CPU determines overall performance. Make sure the socket matches the motherboard.'
  },
  gpu: {
    title: 'GPU — Graphics Card',
    subtitle: 'Graphics • Rendering',
    specs: {
      'Role': 'Graphics/AI/Game Processing',
      'Examples': 'NVIDIA GeForce, AMD Radeon',
      'Things to Consider': 'VRAM, bandwidth, TDP',
      'Tip': 'For 1080p: 6-8GB; for 1440p+: 8-12GB+'
    },
    desc: 'The GPU determines FPS and visual quality in games. Choose according to resolution.'
  },
  ram: {
    title: 'RAM — Memory',
    subtitle: 'Memory • Speed',
    specs: {
      'Role': 'Temporary memory (working set)',
      'Types': 'DDR4, DDR5',
      'Things to Consider': 'Capacity, frequency, CAS latency',
      'Tip': '16GB is good standard; 32GB for professional editing'
    },
    desc: 'Memory affects multitasking and app loading. Prefer dual-channel kits.'
  },
  storage: {
    title: 'Storage — SSD & HDD',
    subtitle: 'Storage • Speed',
    specs: {
      'Role': 'Data storage',
      'Types': 'NVMe M.2, SATA SSD, HDD',
      'Things to Consider': 'Speed (MB/s) and capacity',
      'Tip': 'Install OS on NVMe for high speed'
    },
    desc: 'NVMe is much faster than SATA/HDD; combine for performance and capacity.'
  },
  mobo: {
    title: 'Motherboard — Mainboard',
    subtitle: 'Platform • Connectivity',
    specs: {
      'Role': 'Connects components and manages communication',
      'Form-factor': 'ATX, mATX, ITX',
      'Things to Consider': 'Socket, chipset, VRM, PCIe slots',
      'Tip': 'For overclocking choose strong VRM'
    },
    desc: 'Pick a board according to CPU socket and needed ports/M.2 slots.'
  },
  psu: {
    title: 'PSU — Power Supply',
    subtitle: 'Power • Stability',
    specs: {
      'Role': 'Supplies power to components',
      'Things to Consider': 'Wattage, 80 PLUS certification, modularity',
      'Tip': 'Choose ~20% headroom above consumption; Gold or higher'
    },
    desc: 'A good PSU prevents stability issues and increases system longevity.'
  },
  case: {
    title: 'Case — Chassis',
    subtitle: 'Design • Cooling',
    specs: {
      'Role': 'Holds and protects components',
      'Form-factor': 'ATX/mATX/ITX',
      'Things to Consider': 'Airflow, space for GPU',
      'Tip': 'Prioritize airflow for performance'
    },
    desc: 'A good case helps with cooling and aesthetics — pick based on your components.'
  },
  cooling: {
    title: 'Cooling — Cooling Systems',
    subtitle: 'Temperature • Noise',
    specs: {
      'Role': 'Removes heat from components',
      'Types': 'Air cooler, AIO liquid',
      'Things to Consider': 'CPU/GPU TDP, noise level',
      'Tip': 'For high TDP consider AIO 240/360mm'
    },
    desc: 'Good cooling increases stability and performance under load.'
  },
  peripherals: {
    title: 'Peripherals & Accessories',
    subtitle: 'UX • Experience',
    specs: {
      'Examples': 'Monitor, keyboard, mouse',
      'Things to Consider': 'Refresh rate, switches, DPI',
      'Tip': 'For gaming: 144Hz+ monitor, mouse with good sensor'
    },
    desc: 'Peripherals improve experience; invest in what you use most.'
  },
  network: {
    title: 'Network — Networking',
    subtitle: 'Connectivity • Latency',
    specs: {
      'Role': 'Connection to internet and local network',
      'Things to Consider': 'Wi-Fi 6/6E, Gigabit LAN, latency',
      'Tip': 'For gaming and streaming, prefer wired connection'
    },
    desc: 'Networking is critical for streaming/gaming; choose low-latency devices.'
  }
};

// Modal + interaction
const modalWrap = document.getElementById('modalWrap');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalContent = document.getElementById('modalContent');
const modalSpecs = document.getElementById('modalSpecs');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.open-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const id = e.currentTarget.getAttribute('data-open');
    openModal(id);
  });
});

function openModal(id) {
  const data = COMPONENTS[id];
  if (!data) return;
  modalTitle.textContent = data.title;
  modalSubtitle.textContent = data.subtitle;
  modalContent.innerHTML = `<p>${data.desc}</p>`;
  modalSpecs.innerHTML = Object.entries(data.specs)
    .map(([k,v]) => `<div style="margin-bottom:8px"><strong>${k}</strong><div class="muted" style="margin-top:4px">${v}</div></div>`)
    .join('');
  modalWrap.classList.add('show');
  modalWrap.setAttribute('aria-hidden','false');
  modalClose.focus();
}

// Close handlers
modalClose.addEventListener('click', closeModal);
modalWrap.addEventListener('click', (e) => {
  if (e.target === modalWrap) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalWrap.classList.contains('show')) closeModal();
});

function closeModal() {
  modalWrap.classList.remove('show');
  modalWrap.setAttribute('aria-hidden','true');
}


