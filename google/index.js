async function initMap() {
  const { Map } = await google.maps.importLibrary("maps");
  const { AdvancedMarkerElement } = await google.maps.importLibrary("marker");
  const map = new Map(document.getElementById("map"), {
    center: { lat: 23.022505, lng: 72.571365 },
    zoom: 8,
    mapId: "4504f8b37365c3d0",
  });

  const markerContent = document.createElement("div");
  markerContent.className = "marker-content";

  //change this depending on chart you need
  var chartOptions = {
    chart: {
      type: "pie",
      backgroundColor: "transparent",
      //adjust size of chart here
      height: 350,
      width: 350,
    },
    title: {
      text: "",
    },
    tooltip: {
      valueSuffix: "%",
    },
    subtitle: {
      text: 'Source:<a href="https://www.mdpi.com/2072-6643/11/3/684/htm" target="_default">MDPI</a>',
    },
    credits: {
      enabled: false,
    },
    plotOptions: {
      series: {
        allowPointSelect: true,
        cursor: "pointer",
        dataLabels: [
          {
            enabled: true,
            distance: 20,
          },
          {
            enabled: true,
            distance: -40,
            format: "{point.percentage:.1f}%",
            style: {
              fontSize: "1em",
              textOutline: "none",
              opacity: 0.7,
            },
            filter: {
              operator: ">",
              property: "percentage",
              value: 10,
            },
          },
        ],
      },
    },
    series: [
      {
        name: "Percentage",
        colorByPoint: true,
        data: [
          {
            name: "Water",
            y: 55.02,
          },
          {
            name: "Fat",
            sliced: true,
            selected: true,
            y: 26.71,
          },
          {
            name: "Carbohydrates",
            y: 1.09,
          },
          {
            name: "Protein",
            y: 15.5,
          },
          {
            name: "Ash",
            y: 1.68,
          },
        ],
      },
    ],
  };
  Highcharts.chart(markerContent, chartOptions);
  const marker = new AdvancedMarkerElement({
    map,
    content: markerContent,
    position: { lat: 23.022505, lng: 72.571365 },
  });
}

initMap();
