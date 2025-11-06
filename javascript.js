Blockly.Arduino['pms5003t_update'] = function(block) {
  var input_pin = block.getFieldValue('Input_PIN');
  var output_pin = block.getFieldValue('Output_PIN');

  Blockly.Arduino.definitions_["pms5003t"]= '\
#include <SoftwareSerial.h>\n\
\n\
SoftwareSerial pms5003t_Serial('+input_pin+','+output_pin+');\n\
\n\
int count = 0;\n\
unsigned char c;\n\
unsigned char high;\n\
long pms[5] = {0, 0, 0, 0, 0};\n\
\n\
void pms5003t_read_() {\n\
  pms5003t_Serial.listen();\n\
  while (pms5003t_Serial.available()) {\n\
    c = pms5003t_Serial.read();\n\
    if(count == 10 || count == 12 || count == 14 || count == 24 || count == 26){high = c; }\n\
    else if(count == 11){pms[0] = 256*high + c;}\n\
    else if(count == 13){pms[1] = 256*high + c;}\n\
    else if(count == 15){pms[2] = 256*high + c;}\n\
    else if(count == 25){pms[3] = (256*high + c)/10;}\n\
    else if(count == 27){pms[4] = (256*high + c)/10;}\n\
    count++;\n\
  }\n\
  while(pms5003t_Serial.available()) pms5003t_Serial.read();\n\
}';
  Blockly.Arduino.setups_["setup_pm35003t_"]='\
pms5003t_Serial.begin(9600);\n\
  while (pms5003t_Serial.available()) {\n\
    c = pms5003t_Serial.read();\n\
    if((count==0 && c!=0x42) || (count==1 && c!=0x4d)) {\n\
      Serial.println("pms5003t check failed");\n\
      break;\n\
    }\n\
    if(count > 27) {\n\
      Serial.println("pms5003t completed");\n\
      break;\n\
    }\n\
  }\n\
  ';
  return 'pms5003t_read_();\n';
};

Blockly.Arduino['pms5003t_get'] = function(block) {
  var type = block.getFieldValue('type');
  return ['pms['+type+']', Blockly.Arduino.ORDER_ATOMIC];
};

Blockly.Arduino['mq135_update'] = function(block) {
  var pin = block.getFieldValue('Input_PIN');

  Blockly.Arduino.definitions_["mq135"]= '\
#include <MQ135.h>\n\
\n\
MQ135 gasSensor = MQ135('+pin+');\n\
\n\
float mq135[2] = {0, 0};\n\
\n\
void mq135_read_() {\n\
  mq135[1] = gasSensor.getPPM();\n\
  delay(100);\n\
}';
  Blockly.Arduino.setups_["setup_pm35003t_"]='\
mq135[0] = gasSensor.getRZero();\n\
  delay(3000);\n\
  Serial.print("MQ135 RZERO Calibration Value : ");\n\
  Serial.println(mq135[0]);\n\
  ';
  return 'mq135_read_();\n';
};

Blockly.Arduino['mq135_get'] = function(block) {
  var type = block.getFieldValue('type');
  return ['mq135['+type+']', Blockly.Arduino.ORDER_ATOMIC];
};

Blockly.Arduino['mq7_update'] = function(block) {
  var pin = block.getFieldValue('Input_PIN');

  Blockly.Arduino.definitions_["mq7"]= '\
#include <MQUnifiedsensor.h>\n\
\n\
MQUnifiedsensor MQ7("LinkIt 7679", 5, 10, '+pin+', "MQ-7");\n\
float COppm;\n\
\n\
void mq7_read_() {\n\
  MQ7.update();\n\
  COppm = MQ7.readSensor();\n\
  delay(100);\n\
}';
  Blockly.Arduino.setups_["setup_mq7_"]='\
MQ7.setRegressionMethod(1);\n\
  MQ7.setA(99.042); MQ7.setB(-1.518);\n\
  MQ7.init();\n\
  Serial.print("Calibrating please wait.");\n\
  float calcR0 = 0;\n\
  for(int i=1; i<=10; ++i) {\n\
    MQ7.update();\n\
    calcR0 += MQ7.calibrate(27.5);\n\
    Serial.print(".");\n\
  }\n\
  MQ7.setR0(calcR0/10);\n\
  Serial.println("  done!.");\n\
  if(isinf(calcR0)) {Serial.println("Warning: Conection issue founded, R0 is infite (Open circuit detected) please check your wiring and supply"); while(1);}\n\
  if(calcR0 == 0){Serial.println("Warning: Conection issue founded, R0 is zero (Analog pin with short circuit to ground) please check your wiring and supply"); while(1);}\n\
  MQ7.serialDebug(true);\n\
  ';
  return 'mq7_read_();\n';
};

Blockly.Arduino['mq7_get'] = function(block) {
  return ['COppm', Blockly.Arduino.ORDER_ATOMIC];
};

Blockly.Arduino['dsco220_get'] = function(block) {
  var pin3 = block.getFieldValue('PIN3');
  var pin4 = block.getFieldValue('PIN4');

  Blockly.Arduino.definitions_["dsco220"]= '\
#include <SoftwareSerial.h>\n\
SoftwareSerial dsco220_Serial('+pin3+','+pin4+');\n\
static unsigned int ucRxBuffer[10];\n\
static byte request[] = {0x42, 0x4d, 0xe3, 0x00, 0x00, 0x01, 0x72};\n\
\n\
int dsco220_read_() {\n\
  dsco220_Serial.listen();\n\
  dsco220_Serial.write(request, 7);\n\
  delay(500);\n\
  if(dsco220_Serial.available()){\n\
    for(int i=0; i<12; i=i+1){\n\
      ucRxBuffer[i]=dsco220_Serial.read();\n\
    }\n\
    return ucRxBuffer[4]*256+ucRxBuffer[5];\n\
  }\n\
  return 0;\n\
}';
  Blockly.Arduino.setups_["setup_dsco220_"]='dsco220_Serial.begin(9600);';
  return ['dsco220_read_()', Blockly.Arduino.ORDER_ATOMIC];
};