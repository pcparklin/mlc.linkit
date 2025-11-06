Blockly.Blocks['pms5003t_update'] = {
  init: function() {
    this.appendDummyInput()
      .appendField(Blockly.Msg.pms5003t_update);
    this.appendDummyInput()
      .appendField("Input")
      .appendField(new Blockly.FieldDropdown([
        ["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"],
        ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"], ["10", "10"], ["11", "11"],
        ["12", "12"], ["13", "13"], ["A0", "A0"], ["A1", "A1"], ["A2", "A2"], ["A3", "A3"],
        ["A4", "A4"], ["A5", "A5"]
      ]), "Input_PIN");
    this.appendDummyInput()
      .appendField("Output")
      .appendField(new Blockly.FieldDropdown([
        ["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"],
        ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"], ["10", "10"], ["11", "11"],
        ["12", "12"], ["13", "13"], ["A0", "A0"], ["A1", "A1"], ["A2", "A2"], ["A3", "A3"],
        ["A4", "A4"], ["A5", "A5"]
      ]), "Output_PIN");
    this.setInputsInline(true);
    this.setOutput(false, null);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(70);
    this.setTooltip("pms5003t_update(Input_PIN, Output_PIN)");
  }
};

Blockly.Blocks['mq135_update'] = {
  init: function() {
    this.appendDummyInput()
      .appendField(Blockly.Msg.mq135_update);
    this.appendDummyInput()
      .appendField("Input")
      .appendField(new Blockly.FieldDropdown([
        ["A0", "A0"], ["A1", "A1"], ["A2", "A2"], ["A3", "A3"], ["A4", "A4"]
      ]), "Input_PIN");
    this.setInputsInline(true);
    this.setOutput(false, null);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(70);
    this.setTooltip("pms5003t_update(Input_PIN)");
  }
};

Blockly.Blocks['mq7_update'] = {
  init: function() {
    this.appendDummyInput()
      .appendField(Blockly.Msg.mq7_update);
    this.appendDummyInput()
      .appendField("Input")
      .appendField(new Blockly.FieldDropdown([
        ["A0", "A0"], ["A1", "A1"], ["A2", "A2"], ["A3", "A3"], ["A4", "A4"]
      ]), "Input_PIN");
    this.setInputsInline(true);
    this.setOutput(false, null);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(70);
    this.setTooltip("mq7_update(Input_PIN)");
  }
}

Blockly.Blocks['pms5003t_get'] = {
  init: function() {
    this.appendDummyInput()
      .appendField(Blockly.Msg.pms5003t_get);
    this.appendDummyInput()
      .appendField(new Blockly.FieldDropdown([
        ["PM1", "0"], ["PM2.5", "1"], ["PM10", "2"], ["Temperature", "3"], ["Humidity", "4"]
      ]), "type")
      .appendField(Blockly.Msg.zh_data);
    this.setInputsInline(true);
    this.setOutput(true, 'Number');
    this.setPreviousStatement(false, null);
    this.setNextStatement(false, null);
    this.setColour(70);
    this.setTooltip("pms5003t_get(type)");
  }
};

Blockly.Blocks['mq135_get'] = {
  init: function() {
    this.appendDummyInput()
      .appendField(Blockly.Msg.mq135_get);
    this.appendDummyInput()
      .appendField(new Blockly.FieldDropdown([["RZero", "0"], ["PPM", "1"]]), "type")
      .appendField(Blockly.Msg.zh_data);
    this.setInputsInline(true);
    this.setOutput(true, 'Number');
    this.setPreviousStatement(false, null);
    this.setNextStatement(false, null);
    this.setColour(70);
    this.setTooltip("mq135_get(type)");
  }
};

Blockly.Blocks['mq7_get'] = {
  init: function() {
    this.appendDummyInput()
      .appendField(Blockly.Msg.mq7_get);
    this.appendDummyInput()
      .appendField(Blockly.Msg.zh_data);
    this.setInputsInline(true);
    this.setOutput(true, 'Number');
    this.setPreviousStatement(false, null);
    this.setNextStatement(false, null);
    this.setColour(70);
    this.setTooltip("mq7_get()");
  }
};

Blockly.Blocks['dsco220_get'] = {
  init: function() {
    this.appendDummyInput()
      .appendField(Blockly.Msg.dsco220_get);
    this.appendDummyInput()
      .appendField("Pin3")
      .appendField(new Blockly.FieldDropdown([
        ["10", "10"], ["3", "3"], ["5", "5"],
        ["6", "6"], ["9", "9"], ["11", "11"]
      ]), "PIN3");
    this.appendDummyInput()
      .appendField("Pin4")
      .appendField(new Blockly.FieldDropdown([
        ["11", "11"], ["3", "3"], ["5", "5"],
        ["6", "6"], ["9", "9"], ["10", "10"]
      ]), "PIN4");
    this.setInputsInline(true);
    this.setOutput(true, 'Number');
    this.setPreviousStatement(false, null);
    this.setNextStatement(false, null);
    this.setColour(70);
    this.setTooltip("dsco220_get(PIN3, PIN4)");
  }
};