import { validateAndParseUrl } from "./validation";
import { isPrivateOrReservedHost, signDownloadPayload, verifyDownloadPayload } from "./security";

function runTests() {
  console.log("=== INICIANDO SUÍTE DE TESTES DE VALIDAÇÃO E SEGURANÇA ===");
  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string) {
    if (condition) {
      console.log(`[PASS] ${testName}`);
      passed++;
    } else {
      console.error(`[FAIL] ${testName}`);
      failed++;
    }
  }

  // 1. SSRF & Host security
  assert(isPrivateOrReservedHost("localhost"), "Bloqueia localhost");
  assert(isPrivateOrReservedHost("127.0.0.1"), "Bloqueia 127.0.0.1");
  assert(isPrivateOrReservedHost("10.0.0.1"), "Bloqueia 10.0.0.1 (RFC1918)");
  assert(isPrivateOrReservedHost("192.168.1.1"), "Bloqueia 192.168.1.1 (RFC1918)");
  assert(isPrivateOrReservedHost("172.20.0.1"), "Bloqueia 172.20.0.1 (RFC1918)");
  assert(isPrivateOrReservedHost("169.254.169.254"), "Bloqueia link-local 169.254.169.254 (Cloud metadata)");
  assert(!isPrivateOrReservedHost("instagram.com"), "Permite host público instagram.com");
  assert(!isPrivateOrReservedHost("facebook.com"), "Permite host público facebook.com");

  // 2. URL validation
  const v1 = validateAndParseUrl("https://www.instagram.com/reel/C2abcd123/");
  assert(v1.isValid && v1.platform === "instagram", "Valida Instagram Reel canônico");

  const v2 = validateAndParseUrl("https://www.facebook.com/reel/987654321/");
  assert(v2.isValid && v2.platform === "facebook", "Valida Facebook Reel canônico");

  const v3 = validateAndParseUrl("https://www.facebook.com/share/r/987654321/");
  assert(v3.isValid && v3.platform === "facebook", "Valida Facebook share /r/ link");

  const v3v = validateAndParseUrl("https://www.facebook.com/share/v/1DtZwXXdZK/");
  assert(v3v.isValid && v3v.platform === "facebook", "Valida Facebook share /v/ link");

  const v4 = validateAndParseUrl("https://fb.watch/mXyZ123/");
  assert(v4.isValid && v4.platform === "facebook", "Valida fb.watch link");

  // 3. Substring attacks & invalid URLs
  const vAttacker = validateAndParseUrl("https://instagram.com.attacker.com/reel/123");
  assert(!vAttacker.isValid && vAttacker.errorMessage === "Plataforma não suportada.", "Bloqueia ataque de subdomínio instagram.com.attacker.com");

  const vEmpty = validateAndParseUrl("");
  assert(!vEmpty.isValid && vEmpty.errorMessage === "Cole um link para continuar.", "Rejeita string vazia com mensagem adequada");

  const vMalicious = validateAndParseUrl("http://169.254.169.254/latest/meta-data");
  assert(!vMalicious.isValid, "Rejeita requisição para AWS/Cloud metadata IP");

  const vWatch = validateAndParseUrl("https://www.facebook.com/watch/?v=123456789&fbclid=abc");
  assert(
    vWatch.isValid && vWatch.platform === "facebook" && vWatch.cleanUrl === "https://www.facebook.com/watch/?v=123456789",
    "Preserva ?v= e remove tracking em facebook.com/watch"
  );

  const vExplore = validateAndParseUrl("https://www.instagram.com/explore/");
  assert(!vExplore.isValid, "Rejeita rota não-mídia /explore/ do Instagram");

  const vEn = validateAndParseUrl("", "en");
  assert(!vEn.isValid && vEn.errorMessage === "Paste a link to continue.", "Retorna mensagem em inglês quando lang=en");

  // 4. Signed download payload security
  const testUrl = "https://scontent.cdninstagram.com/v/t50.2886-16/video.mp4";
  const sig = signDownloadPayload("job_123", testUrl);
  assert(verifyDownloadPayload("job_123", testUrl, sig), "Valida assinatura HMAC de download legítima");
  assert(
    !verifyDownloadPayload("job_123", "http://169.254.169.254/latest/meta-data", sig),
    "Bloqueia tentativa de adulterar URL assinada (anti-SSRF)"
  );

  console.log(`\nResultado dos Testes: ${passed} passaram, ${failed} falharam.`);
  if (failed > 0) process.exit(1);
}

runTests();

