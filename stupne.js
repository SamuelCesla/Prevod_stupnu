document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('form').onsubmit = function(event) {
        event.preventDefault();
        const celsius = Number(document.querySelector('#Celsius').value);
        const fahrenheit = (celsius * 9/5) + 32;
        function convertToFahrenheit(celsius) {
            return (celsius * 9/5) + 32;
        }
        document.querySelector('#result').textContent = `${celsius}°C = ${fahrenheit}°F`;
    };
});