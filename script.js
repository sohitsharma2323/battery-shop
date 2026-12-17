// 1. Category Tabs Switching (Car/SUV, Two-Wheeler, Inverter, Solar)
if(typeof document !== 'undefined') {
  const tabs = document.querySelectorAll('.category-tab');
  const makeSelect = document.getElementById('makeSelect');
  const modelSelect = document.getElementById('modelSelect');
  const fuelSelect = document.getElementById('fuelSelect');
}

const categoryOptions = {
  car: {
    makes: ['Maruti Suzuki', 'Hyundai', 'Tata Motors', 'Mahindra', 'Honda'],
    models: ['Swift / Baleno (35Ah)', 'Creta / Nexon (45Ah)', 'Scorpio / XUV (65Ah)'],
    fuels: ['Petrol / CNG', 'Diesel']
  },
  bike: {
    makes: ['Hero', 'Honda', 'TVS', 'Bajaj', 'Royal Enfield'],
    models: ['Splendor / Shine (4Ah)', 'Apache / Pulsar (5Ah)', 'Classic 350 (9Ah)'],
    fuels: ['Kick Start', 'Self Start']
  },
  inverter: {
    makes: ['Luminous', 'Exide', 'Amaron', 'Microtek'],
    models: ['Tall Tubular 150Ah', 'Jumbo Tubular 180Ah', 'Heavy Duty 200Ah'],
    fuels: ['Home Backup (2-4 Hrs)', 'Office / Shop Backup (4-8 Hrs)']
  },
  solar: {
    makes: ['Luminous Solar', 'Exide Solar', 'UTL Solar', 'Vikram Solar'],
    models: ['C10 Solar Tubular 150Ah', 'C10 Solar Tubular 200Ah'],
    fuels: ['Off-Grid Home System', 'Hybrid Solar System']
  }
};

function updateDropdowns(category) {
  const data = categoryOptions[category];
  if (!data) return;

  makeSelect.innerHTML =
    '<option value="">Select Vehicle / Brand</option>' +
    data.makes.map(item => `<option value="${item.toLowerCase()}">${item}</option>`).join('');

  modelSelect.innerHTML =
    '<option value="">Select Model / Capacity</option>' +
    data.models.map(item => `<option value="${item.toLowerCase()}">${item}</option>`).join('');

  fuelSelect.innerHTML =
    '<option value="">Select Fuel / Usage Type</option>' +
    data.fuels.map(item => `<option value="${item.toLowerCase()}">${item}</option>`).join('');
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    updateDropdowns(tab.getAttribute('data-category'));
  });
});

// 2. Quick Battery Finder Form Submission
if(typeof document !== 'undefined') {
  const finderForm = document.getElementById('batteryFinderForm');
  if (finderForm) {
    finderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const make = makeSelect.options[makeSelect.selectedIndex]?.text || '';
      const model = modelSelect.options[modelSelect.selectedIndex]?.text || '';
      const fuel = fuelSelect.options[fuelSelect.selectedIndex]?.text || '';

    if (!makeSelect.value || !modelSelect.value) {
      alert('Kripya pehle Vehicle/Brand aur Model/Capacity chunein.');
      return;
    }

    alert(`Matching Battery Found!\nSelection: ${make} - ${model} (${fuel})\nNeeche Catalog me best exchange price dekhein!`);
    const catalogSection = document.getElementById('catalog');
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}}

// 3. Catalog Category Filter
if(typeof document !== 'undefined') {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const batteryCards = document.querySelectorAll('.battery-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      batteryCards.forEach(card => {
        card.style.display = (filter === 'all' || card.getAttribute('data-type') === filter) ? 'flex' : 'none';
      });
    });
  });
}

// 4. Live Price Calculation & Pre-fill Order Form
if(typeof document !== 'undefined') {
  const selectedBattery = document.getElementById('selectedBattery');
  const orderQty = document.getElementById('orderQty');
  const exchangeCheck = document.getElementById('exchangeCheck');
  const summaryModel = document.getElementById('summaryModel');
  const summaryQty = document.getElementById('summaryQty');
  const summaryBase = document.getElementById('summaryBase');
  const summaryDiscount = document.getElementById('summaryDiscount');
  const summaryTotal = document.getElementById('summaryTotal');
  function updateOrderSummary() {
    if (!selectedBattery) return;
    const option = selectedBattery.options[selectedBattery.selectedIndex];
    const modelName = option.value;
    const price = parseInt(option.getAttribute('data-price'), 10) || 0;
    const exchangeVal = parseInt(option.getAttribute('data-exchange'), 10) || 0;
    const qty = Math.max(1, parseInt(orderQty.value, 10) || 1);

    const baseTotal = price * qty;
    const discountTotal = exchangeCheck.checked ? exchangeVal * qty : 0;
    const finalTotal = baseTotal - discountTotal;

    summaryModel.textContent = modelName;
    summaryQty.textContent = qty;
    summaryBase.textContent = `₹${baseTotal.toLocaleString('en-IN')}`;
    summaryDiscount.textContent = exchangeCheck.checked ? `- ₹${discountTotal.toLocaleString('en-IN')}` : '₹0';
    summaryTotal.textContent = `₹${finalTotal.toLocaleString('en-IN')}`;
  }
}

if (selectedBattery) {
  selectedBattery.addEventListener('change', updateOrderSummary);
  orderQty.addEventListener('input', updateOrderSummary);
  exchangeCheck.addEventListener('change', updateOrderSummary);
}

document.querySelectorAll('.order-card-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const model = btn.getAttribute('data-model');
    if (selectedBattery) {
      selectedBattery.value = model;
      updateOrderSummary();
      document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// 5. Order Tracking Lookup
if(typeof document !== 'undefined') {
  const trackForm = document.getElementById('trackForm');
  const trackOrderIdInput = document.getElementById('trackOrderId');
  const displayOrderId = document.getElementById('displayOrderId');
  const displayEta = document.getElementById('displayEta');
  const stepElements = document.querySelectorAll('#progressSteps .step');

  function setTrackingStage(stageNum, etaText) {
    stepElements.forEach(step => {
      const num = parseInt(step.getAttribute('data-stage'), 10);
      step.classList.remove('completed', 'active');
      if (num < stageNum) step.classList.add('completed');
      else if (num === stageNum) step.classList.add('active');
    });
    if (etaText && displayEta) {
      displayEta.textContent = etaText;
    }
  }
}

if (trackForm) {
  trackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const enteredId = trackOrderIdInput.value.trim().toUpperCase();
    if (!enteredId) return;

    displayOrderId.textContent = enteredId;
    const lastChar = enteredId.charCodeAt(enteredId.length - 1);
    const stage = (lastChar % 4) + 1;
    const etaMap = {
      1: 'Order Confirmed • Assigning Technician',
      2: '22 Mins (Chhatikara Road Route)',
      3: 'Technician At Location • Installing Battery',
      4: 'Completed • Warranty Registered'
    };
    setTrackingStage(stage, etaMap[stage]);
  });
}

// 6. Single Order Form Submit (Syncs with Admin Table & Live Tracking)
if(typeof document !== 'undefined') {
  const orderForm = document.getElementById('orderForm');
  const adminOrderBody = document.getElementById('adminOrderBody');
  const kpiOrders = document.getElementById('kpiOrders');

  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('custName').value.trim();
      const address = document.getElementById('custAddress').value.trim();
      const battery = selectedBattery.value;
      const orderId = 'HKEW-' + Math.floor(1000 + Math.random() * 9000);

      if (adminOrderBody) {
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
          <td><strong>${orderId}</strong></td>
          <td>${name} (${address.slice(0, 18)}...)</td>
          <td>${battery}</td>
          <td>Unassigned</td>
          <td><button type="button" class="assign-btn" onclick="alert('Technician assigned to ${orderId}!')">Assign Tech</button></td>
        `;
        adminOrderBody.prepend(newRow);
      }

      if (kpiOrders) {
        kpiOrders.textContent = parseInt(kpiOrders.textContent || '14', 10) + 1;
      }
    });


    if (trackOrderIdInput && displayOrderId) {
      trackOrderIdInput.value = orderId;
      displayOrderId.textContent = orderId;
      setTrackingStage(1, 'Order Confirmed • Assigning Technician');
    }

    alert(`Dhanyavaad ${name}! Aapka order confirm ho gaya hai.\nOrder ID: ${orderId}\nAap neeche Track ya Admin section me live status dekh sakte hain.`);
    orderForm.reset();
    updateOrderSummary();
  }
}

// Category Tab Switching
if(typeof document !== 'undefined') {
  const tabButtons = document.querySelectorAll('.category-tab');
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
    });
  });
}

// Find Matching Battery Button Action
if(typeof document !== 'undefined') {
  const findBtn = document.querySelector('.btn-search');
  if (findBtn) {
    findBtn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('बैटरी फाइंडर चालू है! परिणाम जल्द ही दिखाए जाएँगे।');
    });
  }
}