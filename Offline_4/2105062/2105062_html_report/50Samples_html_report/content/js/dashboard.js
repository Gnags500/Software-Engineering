/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 94.66666666666667, "KoPercent": 5.333333333333333};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.8666666666666667, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.68, 500, 1500, "eee/-401"], "isController": false}, {"data": [0.96, 500, 1500, "web/web/-47"], "isController": false}, {"data": [0.96, 500, 1500, "cse/-450"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 150, 8, 5.333333333333333, 265.66, 34, 2400, 71.0, 553.6, 631.1999999999998, 2392.86, 1.5229044834307992, 105.6152898975593, 0.6682536600471085], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["eee/-401", 50, 4, 8.0, 626.0399999999998, 426, 2400, 505.0, 649.0, 1976.7999999999968, 2400.0, 0.5082282147975727, 100.26042328422155, 0.22234984397393806], "isController": false}, {"data": ["web/web/-47", 50, 2, 4.0, 73.64000000000001, 34, 504, 54.5, 100.69999999999999, 195.99999999999932, 504.0, 0.5148323191136647, 1.7802740709850802, 0.22725020335876606], "isController": false}, {"data": ["cse/-450", 50, 2, 4.0, 97.29999999999998, 42, 1067, 56.5, 117.9, 354.4999999999979, 1067.0, 0.517196793379881, 3.7865472265321958, 0.22627359710369796], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["The operation lasted too long: It took 624 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 12.5, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 1,642 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 12.5, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 1,067 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 12.5, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 2,386 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 12.5, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 284 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 12.5, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 1,298 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 12.5, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 504 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 12.5, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 2,400 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 12.5, 0.6666666666666666], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 150, 8, "The operation lasted too long: It took 624 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 1,642 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "The operation lasted too long: It took 1,067 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 2,386 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "The operation lasted too long: It took 284 milliseconds, but should not have lasted longer than 200 milliseconds.", 1], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["eee/-401", 50, 4, "The operation lasted too long: It took 1,642 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "The operation lasted too long: It took 2,386 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "The operation lasted too long: It took 1,298 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "The operation lasted too long: It took 2,400 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "", ""], "isController": false}, {"data": ["web/web/-47", 50, 2, "The operation lasted too long: It took 284 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 504 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "", "", "", "", "", ""], "isController": false}, {"data": ["cse/-450", 50, 2, "The operation lasted too long: It took 624 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 1,067 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "", "", "", "", "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
