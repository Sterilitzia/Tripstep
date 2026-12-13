# Hosted TripStep (Render, or any Docker host). Keys come from the host's environment settings, never from a file.
FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PIP_NO_CACHE_DIR=1 PIP_DISABLE_PIP_VERSION_CHECK=1 \
    TRIPSTEP_CACHE_DIR=/app/.runtime/cache \
    MALLOC_ARENA_MAX=2 TRIPSTEP_OCR_THREADS=2
# MALLOC_ARENA_MAX and 2 OCR threads keep a screenshot request well under the free plan's 512 MB (see backend/screen.py)
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
# Satoshi font from Fontshare (self-hosting is allowed, the repo may not carry it) and the OCR models, fetched at build time
RUN mkdir -p .runtime/cache && python -c "from run import ensure_font; ensure_font()" \
    && python -c "from backend.screen import ocr_engine; ocr_engine()"
EXPOSE 8000
CMD ["sh", "-c", "exec uvicorn backend.app:app --host 0.0.0.0 --port ${PORT:-8000} --proxy-headers --forwarded-allow-ips='*' --log-level warning"]
