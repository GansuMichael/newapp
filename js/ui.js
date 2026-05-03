function toggleMenu() {
  document.getElementById("sidebar").classList.toggle("active");
}

function getFilteredData(data) {
  const from = new Date(document.getElementById("fromDate").value);
  const to = new Date(document.getElementById("toDate").value);

  return data.filter(item => {
    const d = new Date(item.date);
    return (!isNaN(from) ? d >= from : true) &&
           (!isNaN(to) ? d <= to : true);
  });
}