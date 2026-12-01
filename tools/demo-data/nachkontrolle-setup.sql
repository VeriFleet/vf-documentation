-- Setup for the review screenshots (tools/screenshots/shoot-nachkontrolle.mjs), local database only.
-- Run after renaming the seed admin (tools/README.md, step 1) and after importing the sample reviews (step 5).
-- Acceptance threshold at the top company as on the test system, plus one query and one rejection template
-- per language for "TEST GmbH".
SET NAMES utf8mb4;

SET @test_company := (SELECT Id FROM Companies WHERE Name='TEST GmbH' LIMIT 1);
SET @seed_admin := (SELECT Id FROM Users WHERE EmailAddress='test.admin@example.test' LIMIT 1);

UPDATE Companies SET AcceptanceThreshold=0.85 WHERE ParentId IS NULL;

INSERT INTO MailTemplates (Id, CompanyId, Kind, Name, Subject, BodyHtml, BodyText, Language, IsDefault, IsActive, CreatedAt, UpdatedAt, CreatedById, Stage) VALUES
(UUID(), @test_company, 'ManualCheckRejected', 'Ablehnung – Führerschein nicht bestätigt', 'Deine Führerscheinkontrolle wurde abgelehnt',
 '<p>Hallo {{firstName}} {{lastName}},</p><p>leider konnten wir deine Führerscheinkontrolle nicht bestätigen.</p><p>{{reason}}</p><p>Du erhältst gleich eine neue Aufforderung. Bitte fotografiere Vorder- und Rückseite gut lesbar und ohne Spiegelungen.</p><p>Viele Grüße<br>{{brand}}</p>',
 'Hallo {{firstName}} {{lastName}},\n\nleider konnten wir deine Führerscheinkontrolle nicht bestätigen.\n\n{{reason}}\n\nDu erhältst gleich eine neue Aufforderung. Bitte fotografiere Vorder- und Rückseite gut lesbar und ohne Spiegelungen.\n\nViele Grüße\n{{brand}}',
 'German', 0, 1, NOW(), NOW(), @seed_admin, NULL),
(UUID(), @test_company, 'ManualCheckQuery', 'Rückfrage – neues Foto', 'Rückfrage zu deiner Führerscheinkontrolle',
 '<p>Hallo {{firstName}} {{lastName}},</p><p>zu deiner Führerscheinkontrolle haben wir eine Rückfrage:</p><p>{{reason}}</p><p>Viele Grüße<br>{{brand}}</p>',
 'Hallo {{firstName}} {{lastName}},\n\nzu deiner Führerscheinkontrolle haben wir eine Rückfrage:\n\n{{reason}}\n\nViele Grüße\n{{brand}}',
 'German', 0, 1, NOW(), NOW(), @seed_admin, NULL),
(UUID(), @test_company, 'ManualCheckRejected', 'Rejection – licence not confirmed', 'Your driving licence check was rejected',
 '<p>Hello {{firstName}} {{lastName}},</p><p>unfortunately we could not confirm your driving licence check.</p><p>{{reason}}</p><p>You will receive a new request shortly. Please photograph the front and back clearly and without reflections.</p><p>Kind regards<br>{{brand}}</p>',
 'Hello {{firstName}} {{lastName}},\n\nunfortunately we could not confirm your driving licence check.\n\n{{reason}}\n\nYou will receive a new request shortly. Please photograph the front and back clearly and without reflections.\n\nKind regards\n{{brand}}',
 'English', 0, 1, NOW(), NOW(), @seed_admin, NULL),
(UUID(), @test_company, 'ManualCheckQuery', 'Query – new photo', 'A question about your driving licence check',
 '<p>Hello {{firstName}} {{lastName}},</p><p>we have a question about your driving licence check:</p><p>{{reason}}</p><p>Kind regards<br>{{brand}}</p>',
 'Hello {{firstName}} {{lastName}},\n\nwe have a question about your driving licence check:\n\n{{reason}}\n\nKind regards\n{{brand}}',
 'English', 0, 1, NOW(), NOW(), @seed_admin, NULL);
