

function toggleCategories() {
    const heroArea = document.querySelector(".hero-area");

    heroArea.classList.toggle("show-categories");
}



































































const radios = [...document.querySelectorAll('input[name="pack"]')];
const area = document.getElementById('deliveryArea');
const productPrice = document.getElementById('productPrice');
const deliveryPrice = document.getElementById('deliveryPrice');
const totalPrice = document.getElementById('totalPrice');
function updateTotal() {
  const product = Number(document.querySelector('input[name="pack"]:checked').value);
  const delivery = Number(area.value);
  productPrice.textContent = '৳ ' + product;
  deliveryPrice.textContent = '৳ ' + delivery;
  totalPrice.textContent = '৳ ' + (product + delivery);
  document.querySelectorAll('.package').forEach(el => el.classList.toggle('selected', el.querySelector('input').checked));
}
radios.forEach(r => r.addEventListener('change', updateTotal));
area.addEventListener('change', updateTotal);
document.querySelectorAll('.thumb').forEach(btn => btn.addEventListener('click', () => {
  document.getElementById('mainImage').src = btn.dataset.img;
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}));
document.getElementById('orderForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  const product = document.querySelector('input[name="pack"]:checked').value;
  const delivery = area.value;
  const total = Number(product) + Number(delivery);
  const msg = `নতুন অর্ডার%0Aপণ্য: Kemei KM-6330 3 In 1 Hair Trimmer%0Aপ্যাকেজ মূল্য: ৳${product}%0Aডেলিভারি: ৳${delivery}%0Aসর্বমোট: ৳${total}%0Aনাম: ${encodeURIComponent(f.get('customer'))}%0Aমোবাইল: ${encodeURIComponent(f.get('phone'))}%0Aঠিকানা: ${encodeURIComponent(f.get('address'))}%0Aনোট: ${encodeURIComponent(f.get('note') || 'নেই')}`;
  // Demo order: opens WhatsApp with the customer's order details. Replace this number with your own.
  window.open('https://wa.me/8801341000099?text=' + msg, '_blank');
});
updateTotal();