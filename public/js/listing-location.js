(() => {
  const button = document.getElementById("listing-location-pin");
  const status = document.getElementById("listing-location-status");
  const latitudeInput = document.getElementById("listing-latitude");
  const longitudeInput = document.getElementById("listing-longitude");

  if (!button || !status || !latitudeInput || !longitudeInput) return;

  button.addEventListener("click", () => {
    if (!navigator.geolocation) {
      status.textContent = "Location is unavailable in this browser. Enter the address and try again.";
      return;
    }

    button.disabled = true;
    status.textContent = "Getting the property's location…";
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      latitudeInput.value = coords.latitude.toFixed(6);
      longitudeInput.value = coords.longitude.toFixed(6);
      status.textContent = "Approximate nearby-search pin captured. Save the listing to apply it.";
      button.disabled = false;
    }, (error) => {
      status.textContent = error.code === error.PERMISSION_DENIED
        ? "Allow location access in your browser to save a nearby-search pin."
        : "Could not get the location. Try again while at the property.";
      button.disabled = false;
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
  });
})();
