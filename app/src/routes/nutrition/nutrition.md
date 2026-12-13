# Nutrition page 

### feature set
- display of daily cumulative intake
- suggested caloric intake per minutes of activity based on recently pulled strava activity data
    - Some type of calculation between time vs pace/heart rate/effort level
    - might need to put together some sort of index or "effort score" calculation for this
- Ability to manually add/subtract calories/protein amounts from the daily total
- Ability to add/delete preset items/meals that can be quickly added to the total
    - Some kind of slider/fraction input to only add a certain portion of a preset meal
- Place to set daily goals
    - Possible weekly/monthly calender/tracker


### Layout
- Site toolkit headers
- Card at the top with daily numbers
    - + button below the numbers that opens an add/subtract modal
    - User can manually input a number or browse their presets 
- Tool card below main UI with a cal per hours/miles calculator that will automatically add numbers to daily total

### Data
- New DB table for storing days and cal/protein totals
    - Pull data on page load rather than app load
    - 
- New DB table for presets
    - Columns: id, name, cal_total, protein_total, deleted
    - Pull data on page load. Compare performance with pull on modal load
