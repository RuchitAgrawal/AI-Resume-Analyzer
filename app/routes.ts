import {type RouteConfig, index, route} from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route('/auth', 'routes/auth.tsx'),
    route('/upload', 'routes/upload.tsx'),
    route('/resume/:id', 'routes/resume.tsx'),
    route('/wipe', 'routes/wipe.tsx'),
    route('/test-parser', 'routes/test-parser.tsx'),
    route('/test-ats', 'routes/test-ats.tsx'),
    route('/api/parse-resume', 'routes/api.parse-resume.tsx'),
    route('/api/ats-score', 'routes/api.ats-score.tsx'),
    route('/api/generate-feedback', 'routes/api.generate-feedback.tsx'),
    route('/api/full-analysis', 'routes/api.full-analysis.tsx'),
] satisfies RouteConfig;
