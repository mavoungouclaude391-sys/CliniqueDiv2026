<script>
const elements = document.querySelectorAll('.essai');

const observer = new IntersectionObserver(entries = {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('essai');
    }
  })
 });

elements.forEach(el = observer.observe(el));
</script>