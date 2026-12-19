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

    var data = {"OkPercent": 39.333333333333336, "KoPercent": 60.666666666666664};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.38, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.09, 500, 1500, "eee/-401"], "isController": false}, {"data": [0.45, 500, 1500, "web/web/-47"], "isController": false}, {"data": [0.6, 500, 1500, "cse/-450"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 300, 182, 60.666666666666664, 2490.033333333332, 39, 21630, 422.0, 7971.600000000003, 16846.89999999999, 21043.96, 2.9847776340662624, 189.5446892722117, 1.2705514376678937], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["eee/-401", 100, 87, 87.0, 6421.819999999999, 446, 21630, 3765.0, 20865.700000000008, 21037.6, 21624.389999999996, 0.9964526286420343, 179.12434856909402, 0.39671270277810994], "isController": false}, {"data": ["web/web/-47", 100, 55, 55.0, 674.6999999999999, 39, 6511, 212.5, 2158.4000000000015, 3521.599999999995, 6489.009999999989, 1.2599695087378886, 4.319234537024204, 0.5561584159663335], "isController": false}, {"data": ["cse/-450", 100, 40, 40.0, 373.5800000000001, 49, 3993, 177.0, 912.0, 1562.5999999999956, 3986.7199999999966, 1.3265414411546217, 9.71199334407832, 0.580361880505147], "isController": false}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["The operation lasted too long: It took 19,495 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 204 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 10,432 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,639 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 876 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 236 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, 1.098901098901099, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 1,054 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,892 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,582 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 400 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 856 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,271 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 283 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 985 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,115 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 2,206 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 9,089 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,195 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 17,573 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 246 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 276 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,210 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 224 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 516 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,185 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 11,346 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,365 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,689 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 343 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 6,648 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 4,423 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 21,630 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 2,188 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 340 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 221 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 10,050 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 9,003 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 17,752 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,988 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 5,285 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,021 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 9,498 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 243 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 657 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 7,329 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,254 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 827 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 218 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 10,597 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 2,762 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 7,887 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 2,761 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 228 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,711 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 982 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 2,958 milliseconds, but should not have lasted longer than 800 milliseconds.", 2, 1.098901098901099, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 2,627 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 4,058 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 335 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 8,631 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,196 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 4,437 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,993 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 8,589 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 297 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, 1.098901098901099, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 209 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 4,938 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 203 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, 1.098901098901099, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 1,376 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 913 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 277 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,006 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 438 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 952 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,180 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 242 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,180 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,366 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 282 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, 1.098901098901099, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 803 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,318 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 10,825 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,301 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 215 milliseconds, but should not have lasted longer than 200 milliseconds.", 3, 1.6483516483516483, 1.0], "isController": false}, {"data": ["The operation lasted too long: It took 1,705 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 406 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,513 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 9,455 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 334 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 453 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 736 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,446 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 495 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 577 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 18,930 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 15,563 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 2,232 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,293 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 272 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 503 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 225 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,921 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 317 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 15,990 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 681 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 890 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 513 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 4,400 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,576 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 2,272 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,194 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 208 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 912 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, 1.098901098901099, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 674 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,548 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 671 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 324 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 5,343 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 279 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 237 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, 1.098901098901099, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 3,982 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 4,198 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 4,332 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,718 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 6,843 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 7,268 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,378 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to eee.buet.ac.bd:443 [eee.buet.ac.bd/103.94.135.181] failed: Connection timed out: connect", 9, 4.945054945054945, 3.0], "isController": false}, {"data": ["The operation lasted too long: It took 7,110 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 786 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,553 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 2,555 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,232 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 254 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,145 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 6,511 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 2,279 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 8,669 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 16,892 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 464 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,543 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 206 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, 1.098901098901099, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 7,981 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,626 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,674 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 2,205 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,048 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,421 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 3,199 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 868 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 882 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 4,312 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 4,614 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 6,499 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 1,835 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 2,302 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 605 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 274 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 226 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, 1.098901098901099, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 4,171 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}, {"data": ["The operation lasted too long: It took 210 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, 1.098901098901099, 0.6666666666666666], "isController": false}, {"data": ["The operation lasted too long: It took 1,154 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, 0.5494505494505495, 0.3333333333333333], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 300, 182, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to eee.buet.ac.bd:443 [eee.buet.ac.bd/103.94.135.181] failed: Connection timed out: connect", 9, "The operation lasted too long: It took 215 milliseconds, but should not have lasted longer than 200 milliseconds.", 3, "The operation lasted too long: It took 236 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, "The operation lasted too long: It took 2,958 milliseconds, but should not have lasted longer than 800 milliseconds.", 2, "The operation lasted too long: It took 297 milliseconds, but should not have lasted longer than 200 milliseconds.", 2], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["eee/-401", 100, 87, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to eee.buet.ac.bd:443 [eee.buet.ac.bd/103.94.135.181] failed: Connection timed out: connect", 9, "The operation lasted too long: It took 2,958 milliseconds, but should not have lasted longer than 800 milliseconds.", 2, "The operation lasted too long: It took 19,495 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "The operation lasted too long: It took 1,318 milliseconds, but should not have lasted longer than 800 milliseconds.", 1, "The operation lasted too long: It took 10,825 milliseconds, but should not have lasted longer than 800 milliseconds.", 1], "isController": false}, {"data": ["web/web/-47", 100, 55, "The operation lasted too long: It took 215 milliseconds, but should not have lasted longer than 200 milliseconds.", 3, "The operation lasted too long: It took 206 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, "The operation lasted too long: It took 282 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 204 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 1,639 milliseconds, but should not have lasted longer than 200 milliseconds.", 1], "isController": false}, {"data": ["cse/-450", 100, 40, "The operation lasted too long: It took 203 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, "The operation lasted too long: It took 912 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, "The operation lasted too long: It took 226 milliseconds, but should not have lasted longer than 200 milliseconds.", 2, "The operation lasted too long: It took 243 milliseconds, but should not have lasted longer than 200 milliseconds.", 1, "The operation lasted too long: It took 282 milliseconds, but should not have lasted longer than 200 milliseconds.", 1], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
