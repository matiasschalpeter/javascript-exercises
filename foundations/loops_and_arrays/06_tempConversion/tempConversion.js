const convertToCelsius = function(grados_fahrenheit) {
  return (Math.round((((grados_fahrenheit-32) * (5/9))*10))/10);
};

const convertToFahrenheit = function(grados_celsius) {
  return (Math.round(((grados_celsius*(9/5))+32)*10)/10);
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
