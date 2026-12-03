/**
 * Business Rule: Auto-Create Standard Scrum Tasks on Story Creation
 * Table: Story [rm_story]
 * When: After Insert
 * Condition: None
 * Description: Automatically generates four child Scrum Tasks (Analysis, Coding,
 *              Documentation, and Testing) whenever a new User Story is inserted.
 */

(function executeRule(current, previous /*null when async*/) {

    // Loop through choice values 1 to 4 for Scrum Task types:
    // 1 = Analysis, 2 = Coding, 3 = Documentation, 4 = Testing
    for (var i = 1; i < 5; i++) {
        var gr = new GlideRecord('rm_scrum_task');
        gr.initialize();

        var taskType = i.toString();
        gr.type = taskType;
        gr.short_description = 'Scrum Task ' + taskType;
        gr.parent = current.sys_id;

        gr.insert();
    }

})(current, previous);
