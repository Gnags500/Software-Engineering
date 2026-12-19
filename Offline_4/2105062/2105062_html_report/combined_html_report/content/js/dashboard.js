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

    var data = {"OkPercent": 73.77777777777777, "KoPercent": 26.22222222222222};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.68, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.43333333333333335, 500, 1500, "eee/-401"], "isController": false}, {"data": [0.7666666666666667, 500, 1500, "web/web/-47"], "isController": false}, {"data": [0.84, 500, 1500, "cse/-450"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 450, 118, 26.22222222222222, 567.673333333333, 33, 6201, 151.0, 1400.5000000000011, 2801.45, 5098.550000000006, 4.4903457566232605, 311.35872327620615, 1.9703730728932793], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["eee/-401", 150, 59, 39.333333333333336, 1247.6599999999996, 405, 6201, 621.0, 3408.9000000000015, 4581.949999999998, 6064.830000000003, 1.5002700486087495, 295.96489477480947, 0.6563681462663279], "isController": false}, {"data": ["web/web/-47", 150, 35, 23.333333333333332, 257.8066666666666, 33, 3749, 84.0, 705.5000000000002, 1232.6499999999958, 3052.3400000000124, 1.5191257937432272, 5.200058581288421, 0.6705516198944714], "isController": false}, {"data": ["cse/-450", 150, 24, 16.0, 197.55333333333348, 38, 2730, 69.0, 497.4000000000001, 927.9499999999996, 2482.1400000000044, 1.5233375309745298, 11.152794404019579, 0.6664601698013568], "isController": false}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["The operation lasted too long: It took 4,505 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 204 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,458 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,235 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,148 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 323 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 4,220 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,144 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 3,172 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,173 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,034 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,344 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 3,115 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 4,676 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 241 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,156 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,801 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 244 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,139 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,528 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,644 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 883 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 687 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,014 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,487 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 797 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,995 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,169 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,022 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 379 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,102 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 4,807 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 491 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,174 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 253 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 837 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,063 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 373 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 914 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,343 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 408 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 850 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,404 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 203 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, 1.694915254237288, 0.4444444444444444], "isController": false}, {"data": ["The operation lasted too long: It took 1,424 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 978 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 438 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 3,434 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,151 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 3,887 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 306 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, 1.694915254237288, 0.4444444444444444], "isController": false}, {"data": ["The operation lasted too long: It took 287 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 3,183 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 4,439 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 592 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 215 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, 1.694915254237288, 0.4444444444444444], "isController": false}, {"data": ["The operation lasted too long: It took 2,383 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 3,771 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,105 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,919 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 900 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,018 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 3,446 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 312 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 458 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 813 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,214 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 728 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,316 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,050 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,955 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 205 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 674 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 369 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 552 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 446 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 880 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 709 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 5,934 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,464 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,802 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,730 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 668 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,221 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 5,422 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,630 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 3,749 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 6,201 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 945 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 341 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 863 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 368 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 863 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,826 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,199 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,440 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 580 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 2,244 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 586 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 3,874 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,115 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 5,402 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 795 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 888 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 4,755 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 975 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 483 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,231 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 274 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 888 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 955 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,369 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 1,061 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 499 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}, {"data": ["The operation lasted too long: It took 994 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.847457627118644, 0.2222222222222222], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 450, 118, "The operation lasted too long: It took 203 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, "The operation lasted too long: It took 306 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, "The operation lasted too long: It took 215 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, "The operation lasted too long: It took 4,505 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "The operation lasted too long: It took 204 milliseconds, but should not have lasted longer than 200 milliseconds.", 1], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["eee/-401", 150, 59, "The operation lasted too long: It took 3,183 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "The operation lasted too long: It took 4,505 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "The operation lasted too long: It took 1,458 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "The operation lasted too long: It took 1,235 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "The operation lasted too long: It took 1,148 milliseconds, but should not have lasted longer than 800 milliseconds.", 1], "isController": false}, {"data": ["web/web/-47", 150, 35, "The operation lasted too long: It took 204 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 1,487 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 797 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 592 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 323 milliseconds, but should not have lasted longer than 200 milliseconds.", 1], "isController": false}, {"data": ["cse/-450", 150, 24, "The operation lasted too long: It took 728 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 580 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 2,730 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 2,244 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 668 milliseconds, but should not have lasted longer than 200 milliseconds.", 1], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
