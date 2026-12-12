
$(document).ready(function () {
  let jobs = [];
  let activeCategory = "Semua";
  let newestFirst = true;

  // AJAX: mengambil data lowongan dalam format JSON dari folder data.
  $.ajax({
    url: "data/lowongan.json",
    method: "GET",
    dataType: "json",
    success: function (response) {
      jobs = response;
      renderJobs();
      $("#statJobs").text(jobs.length);
      $("#jobCount").text(jobs.length + " peluang tersedia");
    },
    error: function () {
      $("#jobsContainer").html('<div class="loading-state">Data belum dapat dimuat. Jalankan website melalui Live Server atau localhost, bukan dengan membuka file langsung.</div>');
      $("#jobCount").text("Data tidak tersedia");
      showToast("Gagal mengambil data JSON. Periksa server lokal.");
    }
  });

  // DOM: membangun kartu lowongan berdasarkan data.
  function renderJobs() {
    const keyword = $("#searchInput").val().toLowerCase().trim();
    const type = $("#typeFilter").val();
    const location = $("#locationFilter").val();

    let filtered = jobs.filter(function (job) {
      const textMatch = (job.position + " " + job.company).toLowerCase().includes(keyword);
      const categoryMatch = activeCategory === "Semua" || job.type === activeCategory;
      const typeMatch = !type || job.type === type;
      const locationMatch = !location || job.location.toLowerCase().includes(location.toLowerCase());
      return textMatch && categoryMatch && typeMatch && locationMatch;
    });

    filtered.sort((a, b) => newestFirst ? new Date(a.deadline) - new Date(b.deadline) : new Date(b.deadline) - new Date(a.deadline));
    $("#jobsContainer").empty();
    $("#jobCount").text(filtered.length + " peluang ditemukan");
    $("#emptyState").toggleClass("hidden", filtered.length !== 0);

    filtered.forEach(function (job, index) {
      const initials = job.company.split(" ").filter(Boolean).slice(0, 2).map(word => word[0]).join("").toUpperCase();
      const deadline = formatDate(job.deadline);
      const card = `
        <article class="job-card">
          <div class="job-card-top"><div class="company-logo c${(index % 4) + 1}">${escapeHTML(initials)}</div><span class="job-type">${escapeHTML(job.type)}</span></div>
          <h3>${escapeHTML(job.position)}</h3>
          <div class="company-name">${escapeHTML(job.company)}</div>
          <div class="job-meta"><span>⌖ ${escapeHTML(job.location)}</span><span>◷ Batas: ${deadline}</span></div>
          <div class="job-bottom"><span class="deadline">Pendaftaran ditutup <strong>${deadline}</strong></span><button class="detail-btn" data-id="${job.id}">Lihat Detail →</button></div>
        </article>`;
      $("#jobsContainer").append(card);
    });
  }

  function formatDate(dateString) {
    return new Date(dateString + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  }

  // Mencegah teks input pengguna dibaca sebagai HTML.
  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
  }

  // Event Handling + jQuery selector dan efek tampilan.
  $("#searchButton").on("click", renderJobs);
  $("#searchInput, #typeFilter, #locationFilter").on("input change", renderJobs);
  $(".tab").on("click", function () {
    $(".tab").removeClass("active");
    $(this).addClass("active");
    activeCategory = $(this).data("category");
    renderJobs();
  });
  $("#sortButton").on("click", function () {
    newestFirst = !newestFirst;
    $(this).text(newestFirst ? "Urutkan: Tenggat terdekat ↕" : "Urutkan: Tenggat terjauh ↕");
    renderJobs();
  });
  $("#resetFilter").on("click", function () {
    $("#searchInput").val("");
    $("#typeFilter, #locationFilter").val("");
    activeCategory = "Semua";
    $(".tab").removeClass("active").first().addClass("active");
    renderJobs();
  });

  // Event delegation: tombol detail tetap berfungsi pada kartu yang dibuat dinamis.
  $("#jobsContainer").on("click", ".detail-btn", function () {
    const id = Number($(this).data("id"));
    const job = jobs.find(item => item.id === id);
    if (!job) return;
    const requirements = job.requirements.map(item => `<li>${escapeHTML(item)}</li>`).join("");
    const applyButton = job.applyLink ? `<a class="btn btn-primary" href="${escapeHTML(job.applyLink)}" target="_blank" rel="noopener">Buka Link Pendaftaran ↗</a>` : "";
    $("#modalContent").html(`
      <span class="job-type">${escapeHTML(job.type)}</span>
      <h2 id="modalTitle">${escapeHTML(job.position)}</h2>
      <div class="modal-company">${escapeHTML(job.company)} · ${escapeHTML(job.location)}</div>
      <h4>Deskripsi pekerjaan</h4><p>${escapeHTML(job.description)}</p>
      <h4>Persyaratan</h4><ul>${requirements}</ul>
      <h4>Tenggat pendaftaran</h4><p>${formatDate(job.deadline)}</p>${applyButton}
      <button class="btn btn-outline delete-job" data-id="${job.id}">Hapus dari daftar</button>`);
    $("#detailModal").removeClass("hidden").hide().fadeIn(180);
  });

  $("#closeModal, #detailModal").on("click", function (event) {
    if (event.target === this || event.target.id === "closeModal") $("#detailModal").fadeOut(180, function () { $(this).addClass("hidden"); });
  });

  // Fitur hapus data: menghapus dari array dan memperbarui DOM.
  $("#modalContent").on("click", ".delete-job", function () {
    const id = Number($(this).data("id"));
    jobs = jobs.filter(job => job.id !== id);
    $("#detailModal").fadeOut(180, function () { $(this).addClass("hidden"); });
    renderJobs();
    $("#statJobs").text(jobs.length);
    showToast("Lowongan berhasil dihapus dari tampilan.");
  });

  // Fitur tambah data + validasi form.
  $("#jobForm").on("submit", function (event) {
    event.preventDefault();
    const company = $("#company").val().trim();
    const position = $("#position").val().trim();
    const type = $("#jobType").val();
    const location = $("#jobLocation").val().trim();
    const requirementsText = $("#requirements").val().trim();
    const deadline = $("#deadline").val();
    const applyLink = $("#applyLink").val().trim();

    if (!company || !position || !type || !location || !requirementsText || !deadline) {
      setFormMessage("Mohon lengkapi semua kolom wajib.", "error");
      return;
    }
    if (new Date(deadline + "T00:00:00") < new Date(new Date().toDateString())) {
      setFormMessage("Tenggat pendaftaran tidak boleh tanggal yang sudah lewat.", "error");
      return;
    }
    if (applyLink && !/^https?:\/\/.+/i.test(applyLink)) {
      setFormMessage("Link pendaftaran harus diawali http:// atau https://.", "error");
      return;
    }

    const newJob = {
      id: Date.now(),
      company, position, type, location, deadline,
      requirements: requirementsText.split(",").map(item => item.trim()).filter(Boolean),
      description: "Informasi lowongan ditambahkan melalui formulir Pasang Lowongan.",
      applyLink
    };
    jobs.unshift(newJob);
    renderJobs();
    $("#statJobs").text(jobs.length);
    this.reset();
    setFormMessage("Lowongan berhasil ditambahkan ke daftar!", "success");
    showToast("Lowongan baru berhasil ditambahkan.");
    $("#lowongan")[0].scrollIntoView({ behavior: "smooth" });
  });

  function setFormMessage(message, status) {
    $("#formMessage").removeClass("error success").addClass(status).text(message).hide().fadeIn(180);
  }

  function showToast(message) {
    $("#toast").text(message).addClass("show");
    setTimeout(() => $("#toast").removeClass("show"), 2600);
  }

  // Navigasi mobile.
  $("#menuToggle").on("click", function () { $("#mainNav").toggleClass("open"); });
  $("#mainNav a").on("click", function () { $("#mainNav").removeClass("open"); });

  // Efek jQuery: animasi halus saat menampilkan bagian informasi.
  $(".benefit").on("mouseenter", function () { $(this).stop(true).animate({ opacity: 0.78 }, 120); });
  $(".benefit").on("mouseleave", function () { $(this).stop(true).animate({ opacity: 1 }, 120); });
});
