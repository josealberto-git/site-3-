function loadCharts(users){

  const ctx = document.getElementById("chart");

  new Chart(ctx, {
    type:"pie",
    data:{
      labels:["Cliente","Editor","Admin","Master"],
      datasets:[{
        data:[
          users.filter(u=>u.role==="cliente").length,
          users.filter(u=>u.role==="editor").length,
          users.filter(u=>u.role==="admin").length,
          users.filter(u=>u.role==="master").length
        ]
      }]
    }
  });

}