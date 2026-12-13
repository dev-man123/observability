'use strict';

const { NodeTracerProvider } = require('@opentelemetry/sdk-trace-node'); // Updated import
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-http');
const { registerInstrumentations } = require('@opentelemetry/instrumentation');
const { Resource } = require('@opentelemetry/resources');
const { SemanticResourceAttributes } = require('@opentelemetry/semantic-conventions');
const { SimpleSpanProcessor } = require('@opentelemetry/sdk-trace-base');
const { HttpInstrumentation } = require('@opentelemetry/instrumentation-http');
const { ExpressInstrumentation } = require('@opentelemetry/instrumentation-express');

// Initialize the provider
const provider = new NodeTracerProvider({
  resource: new Resource({
    [SemanticResourceAttributes.SERVICE_NAME]: 'service-b',
  }),
});

const JAEGER_ENDPOINT =  "http://jaeger:4318/v1/traces"

// Setup the exporter
const exporter = new OTLPTraceExporter({
  url: JAEGER_ENDPOINT,
});

// Add the exporter to the provider
provider.addSpanProcessor(new SimpleSpanProcessor(exporter));

// Initialize the provider and instrumentations
provider.register();

registerInstrumentations({
  instrumentations: [
    new HttpInstrumentation({
      applyCustomAttributesOnSpan: (span, request, response) => {
        span.setAttribute('custom-attribute', 'custom-value');
      },
    }),
    new ExpressInstrumentation(), // Add this for Express.js instrumentation
  ],
});
``
console.log('Tracing initialized');
