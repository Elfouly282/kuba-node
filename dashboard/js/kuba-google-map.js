(function (window) {
    const DEFAULT_CENTER = { lat: 27.041086, lng: 33.891272 };

    const toNumber = (value) => {
        const num = Number(value);
        return Number.isFinite(num) ? num : null;
    };

    const toLatLngLiteral = (value) => {
        if (!value) return null;
        if (Array.isArray(value) && value.length >= 2) {
            const lat = toNumber(value[0]);
            const lng = toNumber(value[1]);
            return lat == null || lng == null ? null : { lat, lng };
        }
        if (typeof value.lat === 'function' && typeof value.lng === 'function') {
            return { lat: value.lat(), lng: value.lng() };
        }
        const lat = toNumber(value.lat ?? value.latitude);
        const lng = toNumber(value.lng ?? value.longitude);
        return lat == null || lng == null ? null : { lat, lng };
    };

    const latLngsFromPath = (path) => (path || []).map(toLatLngLiteral).filter(Boolean);

    const boundsFromLatLngs = (latlngs) => {
        const bounds = new google.maps.LatLngBounds();
        latlngs.forEach((point) => bounds.extend(point));
        return bounds;
    };

    const paddingValue = (padding) => {
        if (Array.isArray(padding)) return Number(padding[0]) || 25;
        if (padding && typeof padding === 'object') return padding;
        const num = Number(padding);
        return Number.isFinite(num) ? num : 0;
    };

    class HtmlMarker {
        constructor(latlng, options = {}) {
            this._position = toLatLngLiteral(latlng) || { ...DEFAULT_CENTER };
            this._options = options;
            this._map = null;
            this._listeners = {};
            this._overlay = null;
            this._div = null;
            this._googleMarker = null;
        }

        addTo(map) {
            this._map = map;
            if (this._options.icon && this._options.icon.html) {
                this._mountHtml();
            } else {
                this._mountGoogleMarker();
            }
            return this;
        }

        _mountGoogleMarker() {
            this._googleMarker = new google.maps.Marker({
                map: this._map._map,
                position: this._position,
                draggable: Boolean(this._options.draggable),
                icon: this._options.icon && this._options.icon.url ? this._options.icon : undefined,
            });
            this._googleMarker.addListener('drag', () => this._emit('drag', { target: this }));
            this._googleMarker.addListener('dragend', () => {
                const pos = this._googleMarker.getPosition();
                this._position = { lat: pos.lat(), lng: pos.lng() };
                this._emit('dragend', { target: this });
            });
            this._googleMarker.addListener('click', () => this._emit('click', { target: this }));
        }

        _mountHtml() {
            const marker = this;
            this._overlay = new google.maps.OverlayView();
            this._overlay.onAdd = function onAdd() {
                const div = document.createElement('div');
                div.className = marker._options.icon.className || 'kuba-map-marker-icon';
                div.style.position = 'absolute';
                div.style.cursor = marker._options.draggable ? 'grab' : 'pointer';
                div.innerHTML = marker._options.icon.html || '';
                div.addEventListener('click', (event) => {
                    event.stopPropagation();
                    marker._emit('click', { target: marker });
                });
                if (marker._options.draggable) marker._bindHtmlDrag(div);
                marker._div = div;
                this.getPanes().overlayMouseTarget.appendChild(div);
            };
            this._overlay.draw = function draw() {
                if (!marker._div) return;
                const projection = this.getProjection();
                if (!projection) return;
                const point = projection.fromLatLngToDivPixel(new google.maps.LatLng(marker._position.lat, marker._position.lng));
                if (!point) return;
                const size = marker._options.icon.iconSize || [22, 22];
                const anchor = marker._options.icon.iconAnchor || [size[0] / 2, size[1] / 2];
                marker._div.style.left = `${point.x - anchor[0]}px`;
                marker._div.style.top = `${point.y - anchor[1]}px`;
            };
            this._overlay.onRemove = function onRemove() {
                if (marker._div && marker._div.parentNode) marker._div.parentNode.removeChild(marker._div);
                marker._div = null;
            };
            this._overlay.setMap(this._map._map);
        }

        _bindHtmlDrag(div) {
            const marker = this;
            let dragging = false;

            const onMove = (event) => {
                if (!dragging || !marker._map) return;
                const overlay = marker._overlay;
                const projection = overlay.getProjection();
                if (!projection) return;
                const mapDiv = marker._map._map.getDiv();
                const rect = mapDiv.getBoundingClientRect();
                const clientX = event.touches ? event.touches[0].clientX : event.clientX;
                const clientY = event.touches ? event.touches[0].clientY : event.clientY;
                const point = new google.maps.Point(clientX - rect.left, clientY - rect.top);
                const latLng = projection.fromContainerPixelToLatLng(point);
                if (!latLng) return;
                marker._position = { lat: latLng.lat(), lng: latLng.lng() };
                overlay.draw();
                marker._emit('drag', { target: marker });
            };

            const onUp = () => {
                if (!dragging) return;
                dragging = false;
                marker._map._map.setOptions({ draggable: true, gestureHandling: 'greedy' });
                window.removeEventListener('mousemove', onMove);
                window.removeEventListener('mouseup', onUp);
                window.removeEventListener('touchmove', onMove);
                window.removeEventListener('touchend', onUp);
                marker._emit('dragend', { target: marker });
            };

            const onDown = (event) => {
                event.preventDefault();
                event.stopPropagation();
                dragging = true;
                marker._map._map.setOptions({ draggable: false });
                window.addEventListener('mousemove', onMove);
                window.addEventListener('mouseup', onUp);
                window.addEventListener('touchmove', onMove, { passive: false });
                window.addEventListener('touchend', onUp);
            };

            div.addEventListener('mousedown', onDown);
            div.addEventListener('touchstart', onDown, { passive: false });
        }

        setLatLng(latlng) {
            const next = toLatLngLiteral(latlng);
            if (!next) return this;
            this._position = next;
            if (this._googleMarker) this._googleMarker.setPosition(next);
            if (this._overlay) this._overlay.draw();
            return this;
        }

        getLatLng() {
            if (this._googleMarker) {
                const pos = this._googleMarker.getPosition();
                if (pos) this._position = { lat: pos.lat(), lng: pos.lng() };
            }
            return { lat: this._position.lat, lng: this._position.lng };
        }

        setIcon(icon) {
            this._options.icon = icon;
            if (this._div && icon && icon.html) this._div.innerHTML = icon.html;
            return this;
        }

        bindPopup(html) {
            this._popupHtml = html;
            this.on('click', () => {
                if (!this._map) return;
                if (!this._map._infoWindow) this._map._infoWindow = new google.maps.InfoWindow();
                this._map._infoWindow.setContent(this._popupHtml);
                if (this._googleMarker) this._map._infoWindow.open({ map: this._map._map, anchor: this._googleMarker });
                else {
                    this._map._infoWindow.setPosition(this._position);
                    this._map._infoWindow.open({ map: this._map._map });
                }
            });
            return this;
        }

        bindTooltip(html) {
            this._tooltipHtml = html;
            return this;
        }

        on(event, handler) {
            if (!this._listeners[event]) this._listeners[event] = [];
            this._listeners[event].push(handler);
            return this;
        }

        _emit(event, payload) {
            (this._listeners[event] || []).forEach((handler) => handler(payload));
        }

        remove() {
            if (this._googleMarker) this._googleMarker.setMap(null);
            if (this._overlay) this._overlay.setMap(null);
            this._map = null;
        }
    }

    class ShapeLayer {
        constructor(kind, latlngs, options = {}) {
            this._kind = kind;
            this._path = latLngsFromPath(latlngs);
            this._options = options;
            this._shape = null;
            this._map = null;
            this._listeners = {};
        }

        addTo(map) {
            this._map = map;
            const dashed = Boolean(this._options.dashArray);
            const common = {
                map: map._map,
                path: this._path,
                strokeColor: this._options.color || '#2D4F2E',
                strokeWeight: this._options.weight || 2,
                strokeOpacity: dashed ? 0 : 0.95,
                clickable: true,
            };

            if (this._kind === 'polygon') {
                this._shape = new google.maps.Polygon({
                    ...common,
                    fillColor: this._options.fillColor || this._options.color || '#2D4F2E',
                    fillOpacity: this._options.fillOpacity == null ? 0.25 : this._options.fillOpacity,
                });
            } else {
                this._shape = new google.maps.Polyline(common);
            }

            if (dashed) {
                this._shape.setOptions({
                    strokeOpacity: 0,
                    icons: [{
                        icon: {
                            path: 'M 0,-1 0,1',
                            strokeOpacity: 1,
                            strokeColor: this._options.color || '#2D4F2E',
                            scale: Math.max(2, this._options.weight || 2),
                        },
                        offset: '0',
                        repeat: '12px',
                    }],
                });
            }

            this._shape.addListener('mouseover', (event) => {
                if (!this._tooltipHtml || !this._map) return;
                if (!this._map._infoWindow) this._map._infoWindow = new google.maps.InfoWindow({ disableAutoPan: true });
                this._map._infoWindow.setContent(this._tooltipHtml);
                this._map._infoWindow.setPosition(event.latLng);
                this._map._infoWindow.open({ map: this._map._map });
            });
            this._shape.addListener('mouseout', () => {
                if (this._map && this._map._infoWindow) this._map._infoWindow.close();
            });
            return this;
        }

        bindTooltip(html) {
            this._tooltipHtml = html;
            return this;
        }

        getBounds() {
            return boundsFromLatLngs(this._path);
        }

        setLatLngs(latlngs) {
            this._path = latLngsFromPath(latlngs);
            if (this._shape) this._shape.setPath(this._path);
            return this;
        }

        remove() {
            if (this._shape) this._shape.setMap(null);
            this._map = null;
        }
    }

    class CircleLayer {
        constructor(latlng, options = {}) {
            this._center = toLatLngLiteral(latlng);
            this._options = options;
            this._circle = null;
        }

        addTo(map) {
            this._circle = new google.maps.Circle({
                map: map._map,
                center: this._center,
                radius: this._options.radius || 100,
                strokeColor: this._options.color || '#2D4F2E',
                strokeWeight: this._options.weight || 2,
                fillColor: this._options.fillColor || this._options.color || '#2D4F2E',
                fillOpacity: this._options.fillOpacity == null ? 0.25 : this._options.fillOpacity,
            });
            return this;
        }

        remove() {
            if (this._circle) this._circle.setMap(null);
        }
    }

    class KubaMap {
        constructor(elementId, options = {}) {
            const el = typeof elementId === 'string' ? document.getElementById(elementId) : elementId;
            const center = toLatLngLiteral(options.center) || { ...DEFAULT_CENTER };
            this._el = el;
            this._listeners = {};
            this._infoWindow = null;
            this._map = new google.maps.Map(el, {
                center,
                zoom: options.zoom || 12,
                mapTypeId: 'hybrid',
                tilt: 0,
                streetViewControl: false,
                fullscreenControl: false,
                mapTypeControl: true,
                mapTypeControlOptions: {
                    style: google.maps.MapTypeControlStyle.DROPDOWN_MENU,
                    mapTypeIds: ['hybrid', 'roadmap', 'satellite'],
                },
                gestureHandling: options.scrollWheelZoom === false ? 'cooperative' : 'greedy',
                clickableIcons: false,
            });
        }

        setView(latlng, zoom) {
            const center = toLatLngLiteral(latlng);
            if (center) this._map.setCenter(center);
            if (zoom != null) this._map.setZoom(zoom);
            return this;
        }

        panTo(latlng) {
            const center = toLatLngLiteral(latlng);
            if (center) this._map.panTo(center);
            return this;
        }

        getCenter() {
            const center = this._map.getCenter();
            return { lat: center.lat(), lng: center.lng() };
        }

        getZoom() {
            return this._map.getZoom();
        }

        fitBounds(bounds, options = {}) {
            const googleBounds = bounds instanceof google.maps.LatLngBounds
                ? bounds
                : boundsFromLatLngs(latLngsFromPath(bounds));
            this._map.fitBounds(googleBounds, paddingValue(options.padding));
            return this;
        }

        invalidateSize() {
            const center = this.getCenter();
            const zoom = this.getZoom();
            google.maps.event.trigger(this._map, 'resize');
            if (center) this._map.setCenter(center);
            if (zoom != null) this._map.setZoom(zoom);
            return this;
        }

        on(event, handler) {
            if (event === 'click') {
                this._map.addListener('click', (e) => {
                    handler({
                        latlng: {
                            lat: e.latLng.lat(),
                            lng: e.latLng.lng(),
                        },
                    });
                });
            }
            return this;
        }

        removeLayer(layer) {
            if (layer && typeof layer.remove === 'function') layer.remove();
            else if (layer && typeof layer.setMap === 'function') layer.setMap(null);
            return this;
        }
    }

    window.L = {
        map(elementId, options) {
            return new KubaMap(elementId, options);
        },
        tileLayer() {
            return { addTo() { return this; } };
        },
        marker(latlng, options) {
            const marker = new HtmlMarker(latlng, options || {});
            marker.addTo = function addTo(map) {
                HtmlMarker.prototype.addTo.call(marker, map);
                return marker;
            };
            return marker;
        },
        polygon(latlngs, options) {
            const layer = new ShapeLayer('polygon', latlngs, options || {});
            layer.addTo = function addTo(map) {
                ShapeLayer.prototype.addTo.call(layer, map);
                return layer;
            };
            return layer;
        },
        polyline(latlngs, options) {
            const layer = new ShapeLayer('polyline', latlngs, options || {});
            layer.addTo = function addTo(map) {
                ShapeLayer.prototype.addTo.call(layer, map);
                return layer;
            };
            return layer;
        },
        circle(latlng, options) {
            const layer = new CircleLayer(latlng, options || {});
            layer.addTo = function addTo(map) {
                CircleLayer.prototype.addTo.call(layer, map);
                return layer;
            };
            return layer;
        },
        divIcon(options) {
            return options || {};
        },
    };
})(window);
