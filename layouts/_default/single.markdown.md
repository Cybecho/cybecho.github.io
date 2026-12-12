{{- $desc := partial "plain-description.html" . -}}
{{- $series := slice -}}
{{- with .Params.series -}}
  {{- if reflect.IsSlice . -}}
    {{- range . -}}
      {{- $series = $series | append (printf "%s" .) -}}
    {{- end -}}
  {{- else -}}
    {{- $series = slice (printf "%s" .) -}}
  {{- end -}}
{{- end -}}
{{- $tags := slice -}}
{{- with .Params.tags -}}
  {{- if reflect.IsSlice . -}}
    {{- range . -}}
      {{- $tags = $tags | append (printf "%s" .) -}}
    {{- end -}}
  {{- else -}}
    {{- $tags = slice (printf "%s" .) -}}
  {{- end -}}
{{- end -}}
{{- $modified := .Lastmod -}}
{{- if or (not $modified) $modified.IsZero -}}
  {{- $modified = .Date -}}
{{- end -}}
# {{ .Title }}

- Canonical: {{ .Permalink }}
- Published: {{ .Date.Format "2006-01-02T15:04:05Z07:00" }}
- Modified: {{ $modified.Format "2006-01-02T15:04:05Z07:00" }}
- Series: {{ delimit $series ", " }}
- Tags: {{ delimit $tags ", " }}
- Language: ko-KR
- Summary: {{ $desc }}

---

{{ .RawContent }}
