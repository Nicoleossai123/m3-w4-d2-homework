class SearchApp {
  constructor(data) {
    this.data = data;
    this.searchInput = document.getElementById('searchInput');
    this.searchBtn = document.getElementById('searchBtn');
    this.resultsContainer = document.getElementById('resultsContainer');

    this.searchBtn.addEventListener('click', () => this.handleSearch());
  }

  handleSearch() {
    const query = this.searchInput.value.trim().toLowerCase();
    const results = this.data.filter(item => item.toLowerCase().includes(query));
    this.displayResults(results);
  }

  displayResults(results) {
    this.resultsContainer.innerHTML = '';

    if (results.length === 0) {
      this.resultsContainer.innerHTML = '<p>No results found.</p>';
      return;
    }

    const ul = document.createElement('ul');
    results.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });

    this.resultsContainer.appendChild(ul);
  }
}

const sampleData = ['Apple', 'Banana', 'Orange', 'Grapes', 'Watermelon'];

document.addEventListener('DOMContentLoaded', () => {
  new SearchApp(sampleData);
});