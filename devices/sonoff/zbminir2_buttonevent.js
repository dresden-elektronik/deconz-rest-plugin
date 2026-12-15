/* global ZclFrame, ZCL_REPORT, button_event */

// External switch events, mostly useful in detached relay mode (config/clickmode 'decoupled').
// The relay's own On/Off attribute reports are not button events.

button_event([
  [0x0006, 0x02, 1002], // Toggle command
  [0xFC11, ZCL_REPORT, function () {
    // report payload: attribute id lo, hi, datatype, value
    if (ZclFrame.at(0) !== 0x28 || ZclFrame.at(1) !== 0x00) return;
    // 0x0028 detached relay action event (firmware >= 1.1.0): 2 double press, 3 long press, 4 switch on, 5 switch off
    return {2: 1004, 3: 1001, 4: 1002, 5: 2002}[ZclFrame.at(3)];
  }]
]);
