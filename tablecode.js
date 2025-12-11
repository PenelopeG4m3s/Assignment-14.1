// function to load the data into the table
function loadData(){
    // array of problem projects
    let arrProblems = [
        ["Crowdstrike", 2024, "$5.4B"],
        ["Facebook", 2020, "$90M"],
        ["Citibank", 2020, "$900M"],
        ["Mars Climate Orbiter", 1999, "327M"]
    ];

    // nested for loops to display the data
    for (let i = 0; i < arrProblems.length; i++){
        // create the table row to store the data
        let tr = document.createElement("tr");

        // loop through each nested array
        for (let j = 0; j < arrProblems[i].length; j++){
            // create the table data to display 1 piece of data
            let td = document.createElement("td");

            // put the data in the td
            td.textContent = arrProblems[i][j];

            // append the new data to the existing row
            tr.appendChild(td);
        }

        // add the new row to the existing table
        document.getElementById("tblData").appendChild(tr);
    }
}

loadData();