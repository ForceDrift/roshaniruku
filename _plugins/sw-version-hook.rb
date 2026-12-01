Jekyll::Hooks.register :site, :post_write do |site|
  path = File.join(site.dest, "sw.min.js")
  next unless File.exist?(path)

  version = Time.now.to_i
  bootstrap = <<~JS
    /* sw-build:#{version} */
    self.addEventListener("install", () => self.skipWaiting());
    self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
  JS

  File.write(path, bootstrap + File.read(path))
end
