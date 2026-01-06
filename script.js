const apiKey = "cb73da7d43msh238eb8c9c86bcb8p1db87ajsn5bc0989190a6";

async function searchJobs() {
  const keyword = document.getElementById("keyword").value;
  const location = document.getElementById("location").value;
  const resultsDiv = document.getElementById("results");

  resultsDiv.innerHTML = "<p>Loading jobs...</p>";

  try {
    const response = await fetch(`https://jsearch.p.rapidapi.com/search?query=${keyword}+in+${location}&num_pages=1`, {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': apiKey,
        'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
      }
    });

    const data = await response.json();
    resultsDiv.innerHTML = "";

    if (data.data && data.data.length > 0) {
      data.data.forEach(job => {
        const jobCard = document.createElement("div");
        jobCard.className = "job-card";
        jobCard.innerHTML = `
          <h3>${job.job_title}</h3>
          <p><strong>Company:</strong> ${job.employer_name}</p>
          <p><strong>Location:</strong> ${job.job_city}, ${job.job_country}</p>
          <p><strong>Type:</strong> ${job.job_employment_type}</p>
          <a href="${job.job_apply_link}" target="_blank">Apply Now</a>
          <br>
          <button onclick='saveJob(${JSON.stringify(job)})'>Save Job</button>
        `;
        resultsDiv.appendChild(jobCard);
      });
    } else {
      resultsDiv.innerHTML = "<p>No jobs found.</p>";
    }
  } catch (error) {
    resultsDiv.innerHTML = `<p>Error: ${error.message}</p>`;
  }
}

async function saveJob(job) {
  if (typeof db === "undefined") {
    alert("Database is not configured.");
    return;
  }

  const { ref, push, get, remove } = window;
  const savedJobsRef = ref(db, "savedJobs");

  try {
    const snapshot = await get(savedJobsRef);
    const jobs = snapshot.exists() ? snapshot.val() : {};
    const jobEntries = Object.entries(jobs);

    if (jobEntries.length >= 20) {
      const oldestKey = jobEntries[0][0];
      await remove(ref(db, `savedJobs/${oldestKey}`));
    }

    await push(savedJobsRef, job);
    alert("Job saved to your list!");
  } catch (error) {
    alert("Error saving job: " + error.message);
  }
}

window.searchJobs = searchJobs;
window.saveJob = saveJob;

