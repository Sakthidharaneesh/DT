class Mt5Translator:
    def __init__(self) -> None:
        self._ready = False
        self._pipeline = None
        self._tokenizer = None
        self._model = None
        self._error = None

    def _load(self) -> None:
        if self._ready:
            return
        try:
            from transformers import AutoModelForSeq2SeqLM, AutoTokenizer

            model_name = "google/mt5-small"
            tokenizer = AutoTokenizer.from_pretrained(model_name)
            model = AutoModelForSeq2SeqLM.from_pretrained(model_name)
            # Store tokenizer and model; avoid using pipeline task names which
            # can vary between transformers versions and cause KeyError.
            self._tokenizer = tokenizer
            self._model = model
            self._pipeline = True
        except Exception as exc:
            self._error = exc
            self._pipeline = None
        self._ready = True

    def translate(self, text: str, source_lang: str | None, target_lang: str) -> str:
        if not text:
            return ""
        self._load()
        if self._pipeline is None:
            return text
        source = source_lang or "auto"
        if source.lower() in {"auto", "auto detect", "unknown"}:
            prompt = f"translate to {target_lang}: {text}"
        else:
            prompt = f"translate {source} to {target_lang}: {text}"
        try:
            # Use tokenizer + model.generate for stable behavior across versions.
            inputs = self._tokenizer(prompt, return_tensors="pt", truncation=True)
            outputs = self._model.generate(**inputs, max_length=512, num_beams=4, do_sample=False)
            decoded = self._tokenizer.decode(outputs[0], skip_special_tokens=True)
            return decoded
        except Exception:
            return text
